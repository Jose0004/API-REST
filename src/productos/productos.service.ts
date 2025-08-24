import { Injectable, NotFoundException } from '@nestjs/common';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductosService {
  private productos: Producto[] = [];
  private contador = 1;

  create(createProductoDto: CreateProductoDto) {
    const nuevo: Producto = {
      id: this.contador++,
      ...createProductoDto,
    };
    this.productos.push(nuevo);
    return nuevo;
  }

  findAll() {
    return this.productos;
  }

  findOne(id: number) {
    const producto = this.productos.find((p) => p.id === id);
    if (!producto) throw new NotFoundException(`Producto ${id} no encontrado`);
    return producto;
  }

  update(id: number, updateProductoDto: UpdateProductoDto) {
    const producto = this.findOne(id);
    const actualizado = { ...producto, ...updateProductoDto };
    this.productos = this.productos.map((p) =>
      p.id === id ? actualizado : p,
    );
    return actualizado;
  }

  remove(id: number) {
    const producto = this.findOne(id);
    this.productos = this.productos.filter((p) => p.id !== id);
    return producto;
  }
}
