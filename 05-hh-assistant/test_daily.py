"""Regression checks for the customized hh-assistant daily view."""
import sqlite3
import unittest
from hhassist import daily, storage


class DailyReportTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.row_factory = sqlite3.Row
        storage._prepare(self.db)
        for vid, title in [("1", "Manual QA"), ("2", "QA Lead"),
                           ("3", "Senior QA"), ("4", "QA Automation")]:
            self.db.execute(
                "INSERT INTO vacancies(id,title,company,work_format,area) VALUES(?,?,?,?,?)",
                (vid, title, "Demo " + vid, "удалённо", "Москва"))
            storage.save_score(self.db, vid, 99, "откликаться", [])

    def test_role_filter_overrides_high_score(self):
        ready, review = daily.select_vacancies(self.db, 8, {"manual_qa_only": True})
        self.assertEqual([v["id"] for v in ready + review], ["1"])

    def test_duplicate_events_do_not_inflate_conversion(self):
        for vid in ("1", "1", "2"):
            storage.add_application(self.db, vid, storage.STATUS_SENT)
        self.db.execute("INSERT INTO qa_replies VALUES ('1','invite')")
        report = daily.replies(self.db)
        self.assertIn("Отклики за 7 дней · 2", report)
        self.assertIn("приглашений 1 (50.0%)", report)


if __name__ == "__main__":
    unittest.main()
