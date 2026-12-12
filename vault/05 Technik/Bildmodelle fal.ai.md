---
tags: [technik, fal, bilder]
updated: 2026-12-12
---
# Bildmodelle (fal.ai)

Nur noch für KI-Standbilder der Traum-Stil-Videos. **Die Yusuf-Videos benutzen kein fal.ai** ([[Regeln des Nutzers]]).

- **Text zu Bild:** `bash tiktok/studio/fal_gen.sh <out.jpg> "<prompt>" 720 1280 fal-ai/flux/dev` (flux/dev, Hochformat). Für die Yusuf-Proben 1024×1792.
- **Mit Referenzbildern:** `bash tiktok/studio/fal_ref.sh <out.jpg> "<prompt>" fal-ai/nano-banana/edit <ref1> <ref2>` (etwa 4 ¢ pro Bild, Ausgabe 768×1344, reicht für Zoom bis 1,35). Referenzbilder ohne TikTok-Oberfläche zuschneiden und **nie ins Repo legen**; im Prompt andere Figuren verlangen, damit nichts 1:1 übernommen wird.
- **Kosten:** flux/dev etwa 4 ¢ pro Bild; 3 Probebilder ≈ 12 bis 14 ¢; ganze Folge 13 bis 15 Bilder ≈ 30 bis 60 ¢.
- **Fallen:** Manche Prompts liefern ein schwarzes Bild (Sicherheitsfilter): umformulieren. „bare chest“ wird abgelehnt (Kleidung nennen). Flux zeichnet trotz „first-person“ meist eine Außensicht. Kleine Signaturen am Bildrand liegen im Zoomrand und werden abgeschnitten (Bilder werden auf 108 % gezeichnet).
- Prompt-Vorsätze und Tiernotizen: [[Grafikstil]].
- Kein Gesicht echter Personen per KI, Menschen als Silhouetten oder Anime-Figuren.
