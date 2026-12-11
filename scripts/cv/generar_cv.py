"""Versión web del CV de Snaider para el portafolio, en inglés y español.

Copia de cv-fuente/generar_cv.py adaptada para publicarse. Diferencias con el original:
  - Sin teléfono, sin correo y sin referencias (llevan números de teléfono).
  - LinkedIn, GitHub y la URL del sitio salen de site.config.json, igual que en el sitio.
  - Escribe los PDF en public/cv/ y no toca la carpeta cv-fuente ni sus PDF.

uso: npm run cv   (o python scripts/cv/generar_cv.py)
"""
import base64
import html
import json
import os
import tempfile

from playwright.sync_api import sync_playwright

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
SALIDA = os.path.join(RAIZ, "public", "cv")
FOTO = base64.b64encode(open(os.path.join(RAIZ, "assets", "foto.png"), "rb").read()).decode()
SITIO = json.load(open(os.path.join(RAIZ, "site.config.json"), encoding="utf-8"))

COMUN = {
    "nombre": "CRISTOPHER SNAIDER<br>GRANADINO FLORES",
    "linkedin": SITIO["linkedin"].replace("https://www.", "").rstrip("/"),
    "github": SITIO["github"].replace("https://", ""),
    "web": SITIO["siteUrl"].replace("https://", ""),
}

DATOS = {
    "EN": {
        "lang": "en",
        "titulo": "Forward Deployed AI Engineer and Full Stack Developer",
        "ubicacion": "Sonzacate, Sonsonate, El Salvador",
        "h_perfil": "PROFILE", "h_resumen": "SUMMARY", "h_contacto": "CONTACT", "h_habilidades": "SKILLS", "h_idiomas": "LANGUAGES",
        "h_exp": "WORK EXPERIENCE", "h_edu": "EDUCATION", "h_cert": "CERTIFICATIONS",
        "l_lugar": "Location", "l_web": "Portfolio",
        "perfil": "Full stack developer who builds and maintains software products with the help of AI tools. "
                  "I turn client needs into working products, from the database to the interface, and I look after "
                  "quality, releases and maintenance. Almost four years of daily customer communication in English "
                  "with a company in the United States.",
        "habilidades": [
            ("Languages", "TypeScript, JavaScript, Java, C++, SQL"),
            ("Frontend", "React, Next.js, Vite, Tailwind CSS, Material UI"),
            ("Backend", "Node.js, NestJS, Express, Spring Boot, REST APIs"),
            ("Data", "PostgreSQL, MySQL, Redis, Drizzle, Sequelize"),
            ("DevOps", "Docker, GitHub Actions, Linux, Nginx, AWS S3"),
            ("Quality", "Playwright, Vitest, code review, accessibility testing"),
            ("AI", "AI assisted development, coding agents, LLMs"),
        ],
        "idiomas": [("Spanish", "Native"), ("English", "Professional working proficiency. Courses at Construye Tu Futuro and ESFE, 2021 to 2023")],
        "experiencia": [
            ("Forward Deployed AI Engineer", "TicoNeural STUDIO, remote", "Nov 2026 to present", [
                "Build client products with AI assisted engineering tools, directing coding agents and verifying their work with tests and code review.",
                "Develop full stack applications with TypeScript, React, NestJS, Express and PostgreSQL, with Redis queues and AWS S3 storage, for a SaaS education platform, a healthcare management system and an insurance claims platform.",
                "Supervise quality and releases with code review, CI/CD pipelines in GitHub Actions and end to end and accessibility tests with Playwright.",
                "Deploy production systems with Docker on Linux servers and keep them running with constant maintenance.",
                "Follow up on client projects and write technical documentation for every delivery.",
            ]),
            ("Customer Service Representative", "Pronto Mowers, Boca Raton, Florida, remote", "Jan 2023 to present", [
                "Support customers by phone, email, live chat and messaging with GoTo Connect and Zoho Desk.",
                "Manage orders and customer records in BigCommerce and handle payment questions with PayPal.",
                "Resolve claims and technical requests and reply to customer reviews in Stamped.",
            ]),
            ("Independent projects", "Freelance", "2026", [
                "Developed with a small team the backend of a management system for a private medical center, in charge of security, deployment and maintenance with Node.js, Express, PostgreSQL, Docker and Nginx.",
                "Built a browser extension that speeds up the daily work of customer support agents in Zoho Desk.",
            ]),
        ],
        "educacion": [
            ("Universidad de Sonsonate", "Systems Engineering, in progress", "2023 to present"),
            ("Universidad de Sonsonate, Innovatech Elite program", "Full stack web development certificate with JavaScript, Node.js, React, MySQL and GitHub. Collaborated on a balanced scorecard platform.", "2024 to 2025"),
            ("Colegio Salarrué", "Technical high school diploma in Software Development", "2020 to 2022"),
        ],
        "certificaciones": [
            ("AI Culture", "CPN", "2025"),
            ("Advanced Project Management", "INCAF", "2024"),
            ("Basic Project Management", "INCAF", "2024"),
        ],
    },
    "ES": {
        "lang": "es",
        "titulo": "Forward Deployed AI Engineer y Desarrollador Full Stack",
        "ubicacion": "Sonzacate, Sonsonate, El Salvador",
        "h_perfil": "PERFIL", "h_contacto": "CONTACTO", "h_habilidades": "HABILIDADES", "h_idiomas": "IDIOMAS",
        "h_exp": "EXPERIENCIA LABORAL", "h_edu": "FORMACIÓN ACADÉMICA", "h_cert": "CERTIFICACIONES",
        "l_lugar": "Ubicación", "l_web": "Portafolio",
        "perfil": "Desarrollador full stack que construye y mantiene productos de software con ayuda de herramientas de IA. "
                  "Convierto las necesidades de cada cliente en productos que funcionan, desde la base de datos hasta la "
                  "interfaz, y me encargo de la calidad, las salidas a producción y el mantenimiento. Casi cuatro años de "
                  "comunicación diaria en inglés con clientes de una empresa de Estados Unidos.",
        "habilidades": [
            ("Lenguajes", "TypeScript, JavaScript, Java, C++, SQL"),
            ("Frontend", "React, Next.js, Vite, Tailwind CSS, Material UI"),
            ("Backend", "Node.js, NestJS, Express, Spring Boot, APIs REST"),
            ("Datos", "PostgreSQL, MySQL, Redis, Drizzle, Sequelize"),
            ("DevOps", "Docker, GitHub Actions, Linux, Nginx, AWS S3"),
            ("Calidad", "Playwright, Vitest, revisión de código, pruebas de accesibilidad"),
            ("IA", "Desarrollo asistido por IA, agentes de programación, LLM"),
        ],
        "idiomas": [("Español", "Nativo"), ("Inglés", "Nivel profesional de trabajo. Cursos en Construye Tu Futuro y ESFE, 2021 a 2023")],
        "experiencia": [
            ("Forward Deployed AI Engineer", "TicoNeural STUDIO, remoto", "Nov 2026 a la fecha", [
                "Construyo productos para clientes con herramientas de ingeniería asistida por IA, dirigiendo agentes de programación y verificando su trabajo con pruebas y revisión de código.",
                "Desarrollo aplicaciones full stack con TypeScript, React, NestJS, Express y PostgreSQL, con colas en Redis y almacenamiento en AWS S3, para una plataforma SaaS educativa, un sistema de gestión clínica y una plataforma de gestión de siniestros de seguros.",
                "Superviso la calidad y las salidas a producción con revisión de código, procesos de CI/CD en GitHub Actions y pruebas de punta a punta y de accesibilidad con Playwright.",
                "Despliego sistemas en producción con Docker en servidores Linux y los mantengo funcionando con mantenimiento constante.",
                "Doy seguimiento a los proyectos de clientes y escribo documentación técnica para cada entrega.",
            ]),
            ("Customer Service Representative", "Pronto Mowers, Boca Raton, Florida, remoto", "Ene 2023 a la fecha", [
                "Atiendo clientes por teléfono, correo, chat en vivo y mensajería con GoTo Connect y Zoho Desk.",
                "Gestiono pedidos y registros de clientes en BigCommerce y consultas de pago con PayPal.",
                "Resuelvo reclamos y solicitudes técnicas y respondo reseñas de clientes en Stamped.",
            ]),
            ("Proyectos independientes", "Freelance", "2026", [
                "Desarrollé con un equipo pequeño el backend de un sistema de gestión para un centro clínico privado, a cargo de la seguridad, el despliegue y el mantenimiento con Node.js, Express, PostgreSQL, Docker y Nginx.",
                "Desarrollé una extensión de navegador que agiliza el trabajo diario de los agentes de soporte en Zoho Desk.",
            ]),
        ],
        "educacion": [
            ("Universidad de Sonsonate", "Ingeniería en Sistemas, estudios en curso", "2023 a la fecha"),
            ("Universidad de Sonsonate, programa Innovatech Elite", "Certificado en desarrollo web full stack con JavaScript, Node.js, React, MySQL y GitHub. Colaboré en una plataforma de Cuadro de Mando Integral.", "2024 a 2025"),
            ("Colegio Salarrué", "Bachillerato Técnico Vocacional en Desarrollo de Software", "2020 a 2022"),
        ],
        "certificaciones": [
            ("Cultura IA", "CPN", "2025"),
            ("Gestión de Proyectos Avanzado", "INCAF", "2024"),
            ("Gestión de Proyectos Básico", "INCAF", "2024"),
        ],
    },
}

CSS = """
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Century Gothic', 'Segoe UI', Arial, sans-serif; color: #2b2b2b; font-size: 8.25pt; line-height: 1.3; }
.hoja { display: flex; width: 210mm; height: 297mm; overflow: hidden; }
.lateral { width: 70mm; background: #ececec; padding: 12mm 7mm 10mm 8mm; }
.principal { flex: 1; padding: 9mm 11mm 8mm 9mm; }
.foto { width: 46mm; height: 46mm; border-radius: 50%; border: 2.2mm solid #8fafd1; background: url('data:image/png;base64,FOTO') 50% 12% / 150% auto; margin: 0 auto 6mm; }
h1 { font-weight: 400; font-size: 19pt; line-height: 1.1; letter-spacing: .3pt; color: #1f1f1f; }
.titulo { font-size: 10pt; color: #4f81bd; margin: 1.6mm 0 3.5mm; font-weight: 600; }
h2 { font-size: 10.5pt; color: #4f81bd; margin: 5mm 0 1.8mm; letter-spacing: .4pt; }
.principal h2 { font-size: 9pt; color: #1f1f1f; border-bottom: .5mm solid #8fafd1; padding-bottom: .8mm; margin: 3.6mm 0 1.8mm; }
.lateral p { margin-bottom: 1.6mm; }
.etq { font-weight: 700; font-size: 8pt; color: #3d3d3d; }
.grupo { margin-bottom: 1.2mm; }
.habs { display: grid; grid-template-columns: 1fr 1fr; column-gap: 6mm; }
.puesto { margin-bottom: 2.6mm; }
.puesto .cab { display: flex; justify-content: space-between; gap: 3mm; }
.puesto .rol { font-weight: 700; }
.puesto .fecha { color: #5b5b5b; white-space: nowrap; }
.puesto .lugar { color: #4f81bd; font-weight: 600; margin-bottom: .6mm; }
ul { padding-left: 4.2mm; }
li { margin-bottom: .35mm; }
li::marker { color: #8fafd1; }
.item { margin-bottom: 1.6mm; }
.item .cab { display: flex; justify-content: space-between; gap: 3mm; }
.item b { font-weight: 700; }
"""


def e(t):
    return html.escape(t)


def pagina(d):
    hab = "".join(f'<div class="grupo"><div class="etq">{e(k)}</div>{e(v)}</div>' for k, v in d["habilidades"])
    idi = "".join(f'<p><span class="etq">{e(k)}</span><br>{e(v)}</p>' for k, v in d["idiomas"])
    exp = "".join(
        f'<div class="puesto"><div class="cab"><span class="rol">{e(r)}</span><span class="fecha">{e(f)}</span></div>'
        f'<div class="lugar">{e(l)}</div><ul>{"".join(f"<li>{e(x)}</li>" for x in pts)}</ul></div>'
        for r, l, f, pts in d["experiencia"])
    edu = "".join(f'<div class="item"><div class="cab"><b>{e(a)}</b><span class="fecha">{e(f)}</span></div>{e(b)}</div>' for a, b, f in d["educacion"])
    cert = "".join(f'<div class="item"><div class="cab"><span><b>{e(a)}</b>, {e(b)}</span><span class="fecha">{e(f)}</span></div></div>' for a, b, f in d["certificaciones"])
    return f"""<!doctype html><html lang="{d['lang']}"><head><meta charset="utf-8"><style>{CSS.replace('FOTO', FOTO)}</style></head>
<body><div class="hoja">
<aside class="lateral">
  <div class="foto"></div>
  <h2>{e(d['h_perfil'])}</h2><p>{e(d['perfil'])}</p>
  <h2>{e(d['h_contacto'])}</h2>
  <p><span class="etq">LinkedIn</span><br>{e(COMUN['linkedin'])}</p>
  <p><span class="etq">GitHub</span><br>{e(COMUN['github'])}</p>
  <p><span class="etq">{e(d['l_web'])}</span><br>{e(COMUN['web'])}</p>
  <p><span class="etq">{e(d['l_lugar'])}</span><br>{e(d['ubicacion'])}</p>
  <h2>{e(d['h_idiomas'])}</h2>{idi}
</aside>
<main class="principal">
  <h1>{COMUN['nombre']}</h1>
  <div class="titulo">{e(d['titulo'])}</div>
  <h2>{e(d['h_exp'])}</h2>{exp}
  <h2>{e(d['h_habilidades'])}</h2><div class="habs">{hab}</div>
  <h2>{e(d['h_edu'])}</h2>{edu}
  <h2>{e(d['h_cert'])}</h2>{cert}
</main>
</div></body></html>"""


CSS_ATS = """
@page { size: A4; margin: 9mm 15mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; color: #222; font-size: 9.5pt; line-height: 1.22; }
h1 { font-size: 20pt; font-weight: 700; letter-spacing: .4pt; }
.titulo { font-size: 11pt; color: #2f5d8a; font-weight: 600; margin: 1mm 0 1.5mm; }
.contacto span { display: inline-block; margin-right: 5mm; color: #333; }
h2 { font-size: 10.5pt; letter-spacing: .6pt; color: #2f5d8a; border-bottom: .4mm solid #2f5d8a; padding-bottom: .6mm; margin: 3.4mm 0 1.5mm; }
.puesto { margin-bottom: 2.4mm; }
.cab { display: flex; justify-content: space-between; gap: 4mm; }
.rol { font-weight: 700; }
.fecha { white-space: nowrap; color: #444; }
.lugar { font-style: italic; color: #444; margin-bottom: .6mm; }
ul { padding-left: 5mm; }
li { margin-bottom: .5mm; }
.grupo { margin-bottom: .8mm; }
.grupo b { display: inline-block; min-width: 24mm; }
.item { margin-bottom: 1.4mm; }
"""


def pagina_ats(d):
    """Versión de una columna, sin foto ni referencias, para sistemas ATS y empresas de EE. UU."""
    exp = "".join(
        f'<div class="puesto"><div class="cab"><span class="rol">{e(r)}</span><span class="fecha">{e(f)}</span></div>'
        f'<div class="lugar">{e(l)}</div><ul>{"".join(f"<li>{e(x)}</li>" for x in pts)}</ul></div>'
        for r, l, f, pts in d["experiencia"])
    hab = "".join(f'<div class="grupo"><b>{e(k)}</b> {e(v)}</div>' for k, v in d["habilidades"])
    edu = "".join(f'<div class="item"><div class="cab"><b>{e(a)}</b><span class="fecha">{e(f)}</span></div>{e(b)}</div>' for a, b, f in d["educacion"])
    cert = "".join(f'<div class="item"><div class="cab"><span><b>{e(a)}</b>, {e(b)}</span><span class="fecha">{e(f)}</span></div></div>' for a, b, f in d["certificaciones"])
    idi = "".join(f'<div class="grupo"><b>{e(k)}</b> {e(v)}</div>' for k, v in d["idiomas"])
    nombre = COMUN["nombre"].replace("<br>", " ")
    return f"""<!doctype html><html lang="{d['lang']}"><head><meta charset="utf-8"><title>{e(nombre)} CV</title><style>{CSS_ATS}</style></head>
<body>
  <h1>{e(nombre)}</h1>
  <div class="titulo">{e(d['titulo'])}</div>
  <div class="contacto"><span>{e(d['ubicacion'])}</span><span>{e(COMUN['linkedin'])}</span><span>{e(COMUN['github'])}</span><span>{e(COMUN['web'])}</span></div>
  <h2>{e(d['h_resumen'])}</h2><p>{e(d['perfil'])}</p>
  <h2>{e(d['h_exp'])}</h2>{exp}
  <h2>{e(d['h_habilidades'])}</h2>{hab}
  <h2>{e(d['h_edu'])}</h2>{edu}
  <h2>{e(d['h_cert'])}</h2>{cert}
  <h2>{e(d['h_idiomas'])}</h2>{idi}
</body></html>"""


# El CV en inglés va en formato ATS (una columna, sin foto ni referencias); el de español conserva el diseño con foto.
FORMATO = {"EN": pagina_ats, "ES": pagina}

NOMBRES = {"EN": "Snaider-Granadino-CV-EN.pdf", "ES": "Snaider-Granadino-CV-ES.pdf"}

if __name__ == "__main__":
    os.makedirs(SALIDA, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
        nav = p.chromium.launch()
        for idioma, d in DATOS.items():
            ruta_html = os.path.join(tmp, f"CV-{idioma}.html")
            open(ruta_html, "w", encoding="utf-8").write(FORMATO[idioma](d))
            pg = nav.new_page()
            pg.goto("file:///" + ruta_html.replace("\\", "/"))
            ruta_pdf = os.path.join(SALIDA, NOMBRES[idioma])
            pg.pdf(path=ruta_pdf, format="A4", print_background=True, prefer_css_page_size=True)
            pg.close()
            print("generado", os.path.relpath(ruta_pdf, RAIZ))
        nav.close()
