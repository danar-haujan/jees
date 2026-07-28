import { Component } from "../component/component.js";
import { Navbar } from "../component/navbar.js";
import { Footer } from "../component/footer.js";

export class KontakPage extends Component {
  render() {
    const navbar = new Navbar({ namaSekolah: "YADIKA" }).render();
    const footer = new Footer().render();
    return `
${navbar}
<main>
<h1>Hubungi Kami</h1>
<p>Email: info@smaharapanbangsa.sch.id</p>
<p>Telepon: (021) 123-4567</p>
</main>
${footer}
`;
  }
}
