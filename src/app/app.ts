import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Foto {
  id: number;
  titulo: string;
  url: string;
  likes: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  fotos: Foto[] = [];

  nuevoTitulo = '';
  nuevaUrl = '';

  ngOnInit(): void {
    const fotosGuardadas = sessionStorage.getItem('galeriaFotos');

    if (fotosGuardadas) {
      this.fotos = JSON.parse(fotosGuardadas);
    } else {
      this.fotos = [
        {
          id: 1,
          titulo: 'Montañas',
          url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
          likes: 0
        },
        {
          id: 2,
          titulo: 'Ciudad',
          url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000',
          likes: 0
        },
        {
          id: 3,
          titulo: 'Playa',
          url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
          likes: 0
        }
      ];

      this.guardarFotos();
    }
  }

  agregarFoto(): void {
    if (!this.nuevoTitulo.trim() || !this.nuevaUrl.trim()) {
      alert('Por favor ingresa un título y una URL.');
      return;
    }

    const nuevaFoto: Foto = {
      id: Date.now(),
      titulo: this.nuevoTitulo,
      url: this.nuevaUrl,
      likes: 0
    };

    this.fotos.push(nuevaFoto);
    this.nuevoTitulo = '';
    this.nuevaUrl = '';

    this.guardarFotos();
  }

  darLike(foto: Foto): void {
    foto.likes++;
    this.guardarFotos();
  }

  eliminarFoto(id: number): void {
    this.fotos = this.fotos.filter(foto => foto.id !== id);
    this.guardarFotos();
  }

  get totalLikes(): number {
    return this.fotos.reduce((total, foto) => total + foto.likes, 0);
  }

  guardarFotos(): void {
    sessionStorage.setItem('galeriaFotos', JSON.stringify(this.fotos));
  }
}