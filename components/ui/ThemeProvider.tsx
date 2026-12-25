// Pose le thème avant le premier affichage : choix enregistré, sinon réglage du système.
const script = `(function(){var t;try{t=localStorage.getItem("kanora-theme")}catch(e){}
if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.setAttribute("data-theme",t)})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
