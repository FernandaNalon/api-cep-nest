import { Module } from '@nestjs/common';
// Importamos o HttpModule para permitir que nossa API faça requisições HTTP para outras APIs externas.
import { HttpModule } from '@nestjs/axios';
import { EnderecoController } from './endereco.controller';
import { EnderecoService } from './endereco.service';

@Module({
  // O HttpModule precisa estar nos imports para o HttpService funcionar.
  imports: [HttpModule],
  controllers: [EnderecoController],
  providers: [EnderecoService],
})
export class EnderecoModule {}