import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('sync_cases', Path(__file__).with_name('sync-cases.py'))
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)

class ProjectionTests(unittest.TestCase):
    def test_partial_dates_are_month_only(self):
        for raw, expected in [('25년 7월 2일','2025-07'),('24년 8월','2024-08'),('25.12.','2025-12'),('26. 1','2026-01'),('26.8','2026-08'),('2026-10-01','2026-10')]:
            self.assertEqual(sync.departure_month(raw), expected)
        for raw in ['', '미정', '26.13', '연락처 010-0000-0000']:
            self.assertIsNone(sync.departure_month(raw))

    def test_only_public_facts_and_booleans_survive(self):
        cases = sync.project([['싱가폴','26.07','완료','고객 이름','전화번호','완료'],['두바이','26년 10월','완료','완료','완료','완료'],['개인 메모','26.08']])
        self.assertEqual(len(cases), 2)
        self.assertEqual(cases[0]['country'], '아랍에미리트')
        self.assertEqual(cases[1]['country'], '싱가포르')
        self.assertEqual(set(cases[0]), {'country','departureMonth','preparationChecks'})
        self.assertEqual(cases[1]['preparationChecks'], [True,False,False,True])

    def test_empty_response_cannot_replace_snapshot(self):
        with self.assertRaises(ValueError):
            sync.project([['출국국가','출국일'],['','']])

if __name__ == '__main__':
    unittest.main()
