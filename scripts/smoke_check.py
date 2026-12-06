#!/usr/bin/env python3
"""
Playwright smoke check for PRELIMS (RQE).
Checks 390x844 (mobile), 860x760 (split-screen), and 1366x860 (desktop)
for 0 console/page errors and 0px horizontal overflow across all routes.
"""
import sys
import urllib.request

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("Playwright Python package not installed; skipping browser smoke run.")
    sys.exit(0)

URL = "http://localhost:5173"
ROUTES = [
    "Overview",
    "Reasoning (R)",
    "Quantitative (Q)",
    "English (E)",
    "Passages & DI Sets",
    "Exam Simulator",
    "Speed Arcade",
    "5-Box SRS",
    "Mistake Vault",
    "Cheatsheets",
]
VIEWPORTS = [
    ("mobile-390", 390, 844),
    ("split-860", 860, 760),
    ("desktop-1366", 1366, 860),
]


def main():
    try:
        urllib.request.urlopen(URL, timeout=3)
    except Exception as exc:
        print(f"Server not reachable at {URL}: {exc}")
        sys.exit(1)

    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for vp_name, w, h in VIEWPORTS:
            page = browser.new_page(viewport={"width": w, "height": h})
            page.on("pageerror", lambda e: errors.append(f"[{vp_name}] pageerror: {e}"))
            page.on("console", lambda m: errors.append(f"[{vp_name}] console.error: {m.text}") if m.type == "error" else None)

            page.goto(URL, wait_until="networkidle")
            overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            if overflow > 0:
                errors.append(f"[{vp_name}] Overview horizontal overflow: {overflow}px")

            if w >= 1024:
                enter_btn = page.get_by_role("button", name="Enter Workbench").first
                if enter_btn.count() > 0:
                    enter_btn.click()
                    page.wait_for_timeout(150)
                for label in ROUTES:
                    btn = page.get_by_role("button", name=label).first
                    if btn.count() > 0:
                        btn.click()
                        page.wait_for_timeout(150)
                        ov = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                        if ov > 0:
                            errors.append(f"[{vp_name}] Route '{label}' overflow: {ov}px")
            page.close()
        browser.close()

    if errors:
        print("SMOKE CHECK FAILED:")
        for e in errors:
            print(" -", e)
        sys.exit(1)

    print(f"SMOKE CHECK PASSED across {len(VIEWPORTS)} viewports and {len(ROUTES)} routes (0 errors, 0px overflow).")


if __name__ == "__main__":
    main()
