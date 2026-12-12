"""Generate the portfolio resume using ReportLab (pip install reportlab)."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/resume/achyuth-pv-resume.pdf'
for name,file in [('Resume','DejaVuSans.ttf'),('ResumeBold','DejaVuSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/'+file))
pdfmetrics.registerFontFamily('Resume',normal='Resume',bold='ResumeBold',italic='Resume',boldItalic='ResumeBold')
W,H=595.276,841.89
c=canvas.Canvas(str(OUT),pagesize=(W,H))
c.setTitle('Achyuth PV | Software & Fintech Projects')
c.setAuthor('Achyuth PV')
c.setKeywords([
    'blockchain','Solana','Solidity','EVM','smart contracts','DeFi','Web3','full-stack',
    'TypeScript','JavaScript','Next.js','React','Node.js','Java','Spring Boot','Python',
    'PostgreSQL','REST APIs','WebSocket','Docker','GitHub Actions','CI/CD','JUnit','Vitest',
    'Phantom','Solflare',
])
L=46; R=W-46; y=H-42
ink='#18232D'; muted='#42515E'; accent='#234E65'
style=ParagraphStyle('body',fontName='Resume',fontSize=9,leading=11.6,textColor=HexColor(ink),spaceAfter=0)
def para(text,size=9,leading=11.6,color=ink,gap=3):
    global y
    st=ParagraphStyle('line',parent=style,fontSize=size,leading=leading,textColor=HexColor(color))
    p=Paragraph(text,st); _,h=p.wrap(R-L,800); p.drawOn(c,L,y-h); y-=h+gap

def section(title):
    global y
    y-=6
    c.setStrokeColor(HexColor('#CAD3D9'));c.setLineWidth(.5);c.line(L,y,R,y)
    y-=14
    c.setFont('ResumeBold',9);c.setFillColor(HexColor(accent));c.drawString(L,y,title)
    y-=6

def entry(title,date):
    global y
    c.setFont('ResumeBold',9.5);c.setFillColor(HexColor(ink));c.drawString(L,y-10,title)
    c.setFont('Resume',8.2);c.setFillColor(HexColor(muted));c.drawRightString(R,y-10,date)
    y-=15

def link(label,url): return f'<a href="{url}" color="{accent}"><u>{label}</u></a>'
def bullet(text): para('• '+text,size=8.9,leading=11.4,gap=2)

def contact_line(items,size=8.5,gap=3):
    """Draw one non-wrapping contact line so full URLs stay intact in the text layer."""
    global y
    widths=[]
    sep='   |   '
    sep_w=pdfmetrics.stringWidth(sep,'Resume',size)
    total=0
    for i,(label,_) in enumerate(items):
        w=pdfmetrics.stringWidth(label,'Resume',size)
        widths.append(w)
        total+=w+(sep_w if i else 0)
    if total>R-L+0.5:
        raise SystemExit(f'Contact line is wider than the text column ({total:.1f}pt): {[label for label,_ in items]}')
    x=L
    baseline=y-size
    for i,((label,url),w) in enumerate(zip(items,widths)):
        if i:
            c.setFillColor(HexColor(muted));c.setFont('Resume',size);c.drawString(x,baseline,sep);x+=sep_w
        c.setFillColor(HexColor(accent if url else ink));c.setFont('Resume',size);c.drawString(x,baseline,label)
        if url:
            c.setStrokeColor(HexColor(accent));c.setLineWidth(0.4);c.line(x,baseline-1.1,x+w,baseline-1.1)
            c.linkURL(url,(x,baseline-2,x+w,baseline+size*0.85),relative=0,thickness=0)
        x+=w
    y=baseline-gap

LINKEDIN='https://www.linkedin.com/in/achyuth-pv-78653528a/'
GITHUB='https://github.com/Achyuth777'
para('<b>ACHYUTH PV</b>',22,25,gap=2)
para('B.Tech IT Student | Software, Fintech &amp; Web3 Projects',10,12.5,accent,gap=5)
contact_line([
    ('Chennai, India',None),
    ('+91 9363225545','tel:+919363225545'),
    ('achyuth.web3@gmail.com','mailto:achyuth.web3@gmail.com'),
    ('achyuth.tech','https://achyuth.tech'),
],gap=2)
contact_line([
    ('github.com/Achyuth777',GITHUB),
    (LINKEDIN,LINKEDIN),
],gap=6)
para('IT undergraduate interested in how software handles inventory, payments and financial risk. Building web projects alongside experience in growth marketing and Web3 community leadership. Seeking software or fintech internship opportunities.',8.9,11.5,gap=1)
section('EDUCATION')
entry('B.Tech, Information Technology','2024 - 2028 (expected)')
para('SRM Institute of Science and Technology, Ramapuram, Chennai | IT-A',8.8,11.2,gap=1)
section('SELECTED PROJECTS')
entry('TreasuryFlow | Corporate payment workflows','Oct - Nov 2026')
para('<b>Java, Spring Boot, PostgreSQL, Solidity, Docker</b>  |  '+link('github.com/Achyuth777/treasuryflow','https://github.com/Achyuth777/treasuryflow')+'  ·  '+link('treasuryflows.vercel.app','https://treasuryflows.vercel.app'),8,10.6,gap=2)
bullet('Four-stage supplier-payment workflow (request, approve, settle, reconcile) in Spring Boot and PostgreSQL, with threshold approvals, idempotent execution, and event-based recovery.')
bullet('Solidity settlement on a local EVM, packaged with Docker Compose and tested in GitHub Actions CI. The live demo is a labeled simulation and moves no real funds.')
entry('CallCoach | Spoken interview practice','Dec 2026')
para('<b>React 19, TypeScript, Java, Spring Boot 4, PostgreSQL, WebSocket</b>  |  '+link('github.com/Achyuth777/CallCoach','https://github.com/Achyuth777/CallCoach'),8,10.6,gap=2)
bullet('Practice app for four interview types (technical, HR, behavioural, system design), with a WebSocket live session and PostgreSQL-backed transcripts and reports.')
bullet('React 19 frontend and Spring Boot 4 API, covered by 70 JUnit and Vitest test files. The server receives answer text; scores are practice feedback, not hiring decisions.')
entry('SupplyLens | Supply-chain planning','Oct 2026')
para('<b>Next.js, TypeScript, React</b>  |  '+link('github.com/Achyuth777/SupplyLens','https://github.com/Achyuth777/SupplyLens'),8,10.6,gap=2)
bullet('Forecasting and purchase-order flow across 60 products, 6 suppliers, and 90 days of sample sales, using exponential smoothing and a draft, ordered, and received lifecycle.')
bullet('Revision checks and duplicate-receipt guards protect inventory updates. Next.js and TypeScript, with GitHub Actions CI on the public demo. Synthetic data, not a live company feed.')
entry('Argus AI | Solana DeFi guardian','Oct 2026')
para('<b>Next.js, TypeScript, Solana</b>  |  '+link('github.com/Achyuth777/argus','https://github.com/Achyuth777/argus')+'  ·  '+link('argus-sooty.vercel.app','https://argus-sooty.vercel.app'),8,10.6,gap=2)
bullet('Extends the team project jahanvi-jha/argus (fork Achyuth777/argus): a Solana DeFi guardian with Phantom and Solflare wallet connection on demo positions.')
bullet('A six-stage correlated shock simulation takes a modeled SOL health factor from 1.72 to 1.27. Protection actions are simulated and are not submitted on-chain.')
section('EXPERIENCE & LEADERSHIP')
entry('Growth Marketing Intern | Kodeus AI','2026')
para('Worked on growth marketing, exploring how people discover a product and understand its value.',8.8,11.2,gap=2)
entry('Web3 Lead | CodeKrafters, SRM Ramapuram','Appointed Aug 2025')
para('Joined the Web3 leadership team and helped host Launchpad, introducing the club and its domains.',8.8,11.2,gap=2)
entry('Social Media Manager | The 333 Collective','Mar - May 2025')
para('Managed posting schedules, collaborated on campaign ideas and reviewed performance metrics to refine social media content.',8.8,11.2,gap=2)
section('SKILLS')
para('TypeScript, JavaScript, Next.js, React, Node.js (Next.js API routes), Java, Spring Boot, Python, Solidity, PostgreSQL, REST APIs, WebSocket, Docker, Git, GitHub Actions CI/CD, JUnit, Vitest, Solana, EVM / Smart Contracts, DeFi, Phantom &amp; Solflare wallets.',8.7,11.2,gap=1)
section('CERTIFICATIONS')
para('<b>Aug 2025</b>  ·  Solidity Smart Contract Development, Cyfrin Updraft<br/><b>Jun 2025</b>  ·  Using MongoDB with Python, MongoDB',8.7,11.2,gap=0)
assert y>36, f'Resume exceeds comfortable bottom margin: y={y}'
c.save()
print(f'{OUT} | remaining bottom space: {y:.1f}pt')
