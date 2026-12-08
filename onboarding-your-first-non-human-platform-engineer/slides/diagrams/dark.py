# Writes the dark variant of the architecture picture. Run it in slides/ after every new SVG export.
import base64
import re

COLORS = {
    "#1f1b21": "#f3f1ff",  # lines and text
    "#5a30c5": "#c3bdff",  # violet lines and titles
    "#ffffff": "#2d2640",  # boxes
    "#f5f4ff": "#3a2a63",  # ECS Fargate
    "#e1dbf5": "#5a30c5",  # the ledger
}

svg = open("public/img/architecture.svg").read()
svg = re.sub(r'(fill|stroke)="(#[0-9a-f]{6})"', lambda m: f'{m[1]}="{COLORS.get(m[2], m[2])}"', svg)


def icon(match):
    # The "Users" icon is dark blue and the ALB icon violet, both without a background.
    text = base64.b64decode(match[2]).decode().replace("#242f3e", "#f3f1ff")
    if "#fff" not in text:
        text = text.replace("#8c4fff", "#c3bdff")
    return match[1] + base64.b64encode(text.encode()).decode()


svg = re.sub(r"(data:image/svg\+xml;base64,)([A-Za-z0-9+/=]+)", icon, svg)
open("public/img/architecture-dark.svg", "w").write(svg)
