"""Optional UI smoke test. Requires Python Playwright and local Chromium."""
from pathlib import Path
import sys
import os
from playwright.sync_api import sync_playwright

base_url = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3097"
screenshots = Path(sys.argv[2]) if len(sys.argv) > 2 else None
if screenshots:
    screenshots.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH","/usr/bin/chromium"), headless=True, args=["--no-sandbox"])
    context = browser.new_context(viewport={"width": 1440, "height": 1000}, accept_downloads=True, reduced_motion="reduce")
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base_url, wait_until="networkidle")
    assert page.get_by_role("heading", name="A year in code.").is_visible()
    assert page.get_by_text("Private review candidate with public-source research", exact=False).is_visible()
    tab = page.get_by_role("tab", name="The experiments", exact=False)
    tab.focus()
    tab.press("ArrowRight")
    assert page.get_by_role("tab", name="The milestones", exact=False).get_attribute("aria-selected") == "true"
    assert page.get_by_role("tabpanel").get_by_role("heading", name="The achievements, in receipts").is_visible()
    page.get_by_role("button", name="Open source", exact=True).click()
    page.get_by_role("searchbox").fill("Dagu")
    page.get_by_role("button", name="Dagu root-run concurrency fix", exact=False).click()
    assert page.get_by_text("A merged Dagu PR addresses root-run ID concurrency.", exact=True).is_visible()
    assert page.get_by_role("link", name="Dagu root-run concurrency fix",exact=False).first.is_visible()
    page.get_by_role("button",name="Windows changed the assumptions",exact=True).click()
    assert page.get_by_text("Candidate reflection: correct cross-platform",exact=False).is_visible()
    page.get_by_role("button",name="How many public PRs?",exact=True).click()
    assert page.get_by_text("The Dec 30 public GitHub search snapshot",exact=False).is_visible()
    page.locator("#documentary").get_by_role("checkbox").check()
    page.get_by_role("textbox",name="What would you like to explore?").fill("Dagu concurrency")
    page.get_by_role("button",name="Ask archive",exact=False).click()
    page.locator(".documentary-output").get_by_text("Dagu root-run concurrency fix:",exact=False).wait_for(state="visible")
    page.get_by_role("button",name="Generate documentary recap",exact=True).click()
    page.locator(".documentary-output").get_by_text("ACT I — Prototype",exact=False).wait_for(state="visible")
    api=page.request.post(base_url+"/api/archive",data={"task":"documentary","consent":True})
    assert api.ok and api.json()["mode"]=="local"
    api=page.request.post(base_url+"/api/archive",data={"task":"invalid"})
    assert api.status==400
    api=page.request.post(base_url+"/api/archive",data={"task":"question","question":"x"*2200})
    assert api.status==413
    replay = page.locator("#replay")
    replay.get_by_role("button",name="A Windows CI correction").click()
    replay.get_by_role("button",name="Disable the Windows check",exact=False).click()
    assert replay.get_by_text("Skipping the check hides",exact=False).is_visible()
    replay.get_by_role("checkbox").check()
    replay.get_by_role("button",name="Get Gemini practice feedback").click()
    replay.get_by_text("LOCAL · DETERMINISTIC FEEDBACK",exact=True).wait_for(state="visible")
    assert replay.get_by_role("heading",name="Expected failure before the fix").is_visible()
    assert replay.get_by_role("heading",name="Expected pass after the fix").is_visible()
    api=page.request.post(base_url+"/api/replay",data={"id":"cloudops","choice":"contract","consent":True})
    assert api.ok and api.json()["mode"]=="local"
    assert api.json()["citations"]==["cloudops"]
    assert api.json()["fallbackReason"]=="disabled"
    assert api.json()["failCriteria"] and api.json()["passCriteria"]
    assert page.request.post(base_url+"/api/replay",data={"id":"cloudops","choice":"private text"}).status==400
    letter = page.get_by_role("textbox", name="Dear future me,")
    letter.fill("Smoke test letter")
    page.get_by_role("button", name="Save locally").click()
    assert page.get_by_role("status").text_content() == "Saved in this browser only."
    page.reload(wait_until="networkidle")
    assert letter.input_value() == "Smoke test letter"
    with page.expect_download() as result:
        page.get_by_role("button", name="Download letter", exact=False).click()
    assert result.value.suggested_filename == "rewind-future-letter.txt"
    assert Path(result.value.path()).read_text() == "Smoke test letter"
    page.get_by_role("button", name="Clear", exact=True).click()
    assert letter.input_value() == ""
    page.reload(wait_until="networkidle")
    assert letter.input_value() == ""
    with page.expect_download() as result:
        page.get_by_role("button", name="Export draft card", exact=False).click()
    assert result.value.suggested_filename == "rewind-draft-card.png"
    assert Path(result.value.path()).read_bytes().startswith(b"\x89PNG\r\n\x1a\n")
    assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth")
    assert not errors, errors
    if screenshots:
        page.reload(wait_until="networkidle")
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=str(screenshots / "rewind-desktop.png"), full_page=True)
    print("PASS desktop: render, keyboard, evidence filtering and archive selection, local Q&A and documentary, API fallback/validation, local capsule save/reload/download/clear, PNG export, no horizontal overflow or JS errors")
    mobile = browser.new_page(viewport={"width":390,"height":844}, reduced_motion="reduce", is_mobile=True, has_touch=True)
    mobile.goto(base_url,wait_until="networkidle")
    assert mobile.get_by_role("heading",name="A year in code.").is_visible()
    assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), mobile.evaluate("({scroll:document.documentElement.scrollWidth, width:window.innerWidth})")
    mobile.get_by_role("tab",name="The corrections",exact=False).click()
    assert mobile.get_by_role("heading",name="The setbacks that teach").is_visible()
    mobile.locator("#replay").get_by_role("button",name="Check the validator",exact=False).click()
    assert mobile.locator("#replay").get_by_text("A contract test checks",exact=False).is_visible()
    assert mobile.locator("#replay").get_by_role("heading",name="Expected pass after the fix").is_visible()
    if screenshots:
        mobile.evaluate("window.scrollTo(0,0)")
        mobile.screenshot(path=str(screenshots / "rewind-mobile.png"),full_page=True)
    print("PASS mobile: 390px layout, chapter interaction, no horizontal overflow")
    browser.close()
