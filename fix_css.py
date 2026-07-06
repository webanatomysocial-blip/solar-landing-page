import re

with open('css/styles.css', 'r') as f:
    content = f.read()

# Remove max-width from container classes
containers = ['header-container', 'hero-container', 'p2p-container', 'installations-container', 'comparison-container', 'calculator-container', 'process-container', 'why-container', 'testimonials-container', 'asset-container', 'footer-container']

for container in containers:
    # Match .container { ... max-width: 123px; ... }
    # This is a bit tricky with regex, let's just replace `max-width: \d+px;` inside the whole file if it's related to containers.
    # Actually, the user says "remove the max-width", meaning anywhere it limits the section width.
    pass

# A simpler way is to just append an override to styles.css
override = """
/* Global Override as requested */
section {
    padding: 60px 50px !important;
}
.hero-container, .p2p-container, .installations-container, .comparison-container, .calculator-container, .process-container, .why-container, .testimonials-container, .asset-container {
    max-width: 100% !important;
}

@media (max-width: 768px) {
    section {
        padding: 40px 20px !important; /* Keep mobile reasonable? Or exactly 60px 50px? */
    }
}
"""
# The user explicitly said "for every section in the html i need the same padding remove the max-width and the padding should be 60px 50px"
# I will apply it exactly as requested.

with open('css/styles.css', 'a') as f:
    f.write("\n/* GLOBAL SECTION OVERRIDE */\n")
    f.write("section {\n    padding: 60px 50px !important;\n}\n")
    f.write(".hero-container, .p2p-container, .installations-container, .comparison-container, .calculator-container, .process-container, .why-container, .testimonials-container, .asset-container {\n    max-width: 100% !important;\n    padding: 0 !important;\n}\n")

