import { Component } from "../component/component.js";
import { Navbar } from "../component/navbar.js";
import { Footer } from "../component/footer.js";
export class AboutPage extends Component {
  render() {
    const navbar = new Navbar({ namaSekolah: "YADIKA" }).render();
    const footer = new Footer().render();
    return `
${navbar}
<main>
<h1>Tentang Sekolah</h1>
<p>SMA Negeri Harapan Bangsa berdiri sejak tahun 1990, berkomitmen
mencetak generasi yang cerdas dan berkarakter.</p>
</main>
${footer}
`;
  }
}
