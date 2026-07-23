import { Component } from '../component/component.js';
import { Navbar } from '../component/navbar.js';
import { Footer } from '../component/footer.js';

export class HomePages extends Component{
    render(){
        const navbar = new Navbar ({namaSekolah: "YADIKA"}).render();
        const footer = new Footer ().render();

        return`
        ${navbar}
        <main>
        <h1>YADIKA SOREANG</h1>
        <p>ini adalah halaman utama dari website sekolah SMK YADIKA YADIKA</p>
        </main>`

    }
}