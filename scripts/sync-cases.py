"""Publish only anonymized case facts; never fetch names, notes, photos or URLs."""
import csv
import io
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

SHEET_ID = '1bKBW8lEp7bY1e_1BdwQrwxF84WU00ytedpZqKme0QRQ'
COUNTRIES = set('독일 멕시코 미국 일본 필리핀 태국 체코 베트남 스웨덴 싱가포르 우즈베키스탄 인도네시아 대만 아랍에미리트 러시아 말레이시아 유럽 캐나다 영국 프랑스 네덜란드 벨기에 스위스 이탈리아 스페인 포르투갈 덴마크 노르웨이 핀란드 아일랜드 오스트리아 폴란드 헝가리 호주 뉴질랜드 중국 홍콩 사우디아라비아 카타르 튀르키예 터키 몽골 인도 브라질 아르헨티나 남아프리카공화국 이집트 그리스 룩셈부르크 슬로바키아 슬로베니아 크로아티아 루마니아 불가리아 에스토니아 라트비아 리투아니아 캄보디아 라오스 미얀마 네팔'.split())
ALIASES = {'싱가폴':'싱가포르', '우즈벡':'우즈베키스탄', '두바이':'아랍에미리트'}

def departure_month(value):
    # The source contains month-only dates: do not invent departure days.
    match = re.fullmatch(r'\s*(\d{2}|\d{4})\s*(?:년|[.\-/])\s*(\d{1,2})(?:\s*월(?:\s*\d{1,2}\s*일)?|[.\-/](?:\s*\d{1,2}\.?)?)?\s*', value)
    if not match:
        return None
    year, month = map(int, match.groups())
    if year < 100:
        year += 2000
    if not 2000 <= year <= 2100 or not 1 <= month <= 12:
        return None
    return f'{year:04d}-{month:02d}'

def project(rows):
    cases = []
    for row in rows:
        values = (row + [''] * 6)[:6]
        raw_country, date, *steps = values
        country = ALIASES.get(raw_country.strip(), raw_country.strip())
        if country not in COUNTRIES:
            continue
        cases.append({'country':country, 'departureMonth':departure_month(date),
                      'preparationChecks':[value.strip() == '완료' for value in steps]})
    if not cases:
        raise ValueError('No valid cases received; keeping last published snapshot')
    cases.sort(key=lambda item:(item['departureMonth'] or '', item['country']), reverse=True)
    return cases

def main():
    query = urlencode({'tqx':'out:csv', 'gid':'858656732', 'headers':'1', 'tq':'select F,G,H,I,J,K'})
    url = f'https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?{query}'
    request = Request(url, headers={'User-Agent':'DrQuarantine-CaseSummary/1.0'})
    with urlopen(request, timeout=45) as response:
        content = response.read(2_000_000).decode('utf-8-sig')
    rows = list(csv.reader(io.StringIO(content)))
    if not rows or rows[0][:2] != ['출국국가', '출국일']:
        raise ValueError('Unexpected source columns; refusing to publish')
    cases = project(rows[1:])
    data = {'schemaVersion':1, 'updatedAt':datetime.now(timezone.utc).isoformat(timespec='seconds'),
            'refreshHours':24, 'cases':cases}
    output = Path(__file__).resolve().parents[1] / 'data' / 'case-summary.json'
    output.parent.mkdir(exist_ok=True)
    temp = output.with_suffix('.tmp')
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    temp.replace(output)
    print(f'Published {len(cases)} anonymous cases across {len({c["country"] for c in cases})} destinations')

if __name__ == '__main__':
    main()
