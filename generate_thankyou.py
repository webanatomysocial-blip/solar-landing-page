import re

with open('index.html', 'r') as f:
    content = f.read()

# Extract from start to end of header
header_match = re.search(r'(.*?</header>)', content, re.DOTALL)
if header_match:
    header_content = header_match.group(1)
else:
    print("Header not found")
    exit(1)

# Extract from footer to end of file
footer_match = re.search(r'(<footer class="footer">.*)', content, re.DOTALL)
if footer_match:
    footer_content = footer_match.group(1)
else:
    print("Footer not found")
    exit(1)

# Change title
header_content = header_content.replace('<title>Commercial Solar Installation Company | Zenith Energy</title>', '<title>Thank You | Zenith Energy</title>')
# Change active link
header_content = header_content.replace('href="#hero" class="nav-link active"', 'href="index.html" class="nav-link"')
header_content = header_content.replace('href="#recent-installations"', 'href="index.html#recent-installations"')
header_content = header_content.replace('href="#testimonials"', 'href="index.html#testimonials"')
header_content = header_content.replace('href="#contact"', 'href="index.html#contact"')

# Thank you section
thank_you_section = """
    <section style="padding: 150px 20px 100px; text-align: center; min-height: 70vh; display: flex; flex-direction: column; justify-content: center; align-items: center; background-color: var(--color-background);">
        <div style="background-color: var(--color-navy); padding: 50px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); max-width: 600px; width: 100%; border: 1px solid rgba(255,255,255,0.1);">
            <svg style="width: 80px; height: 80px; color: #10B981; margin-bottom: 20px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <h1 style="color: white; font-size: 36px; font-weight: 700; margin-bottom: 15px;">Thank You!</h1>
            <p style="color: rgba(255,255,255,0.8); font-size: 18px; line-height: 1.6; margin-bottom: 30px;">
                Your request has been sent successfully. One of our solar experts will be in touch with you shortly to discuss your commercial solar needs.
            </p>
            <a href="index.html" class="btn btn-primary" style="display: inline-flex;">Back to Home</a>
        </div>
    </section>
"""

with open('thank-you.html', 'w') as f:
    f.write(header_content + thank_you_section + footer_content)

print("Created thank-you.html")
