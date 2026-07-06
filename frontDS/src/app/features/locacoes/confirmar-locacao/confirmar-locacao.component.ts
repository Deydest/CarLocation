import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms'; 

import { VeiculoService } from '../../../core/services/veiculo.service';
import { AuthService } from '../../../core/auth/auth.service';
import { LocacaoService } from '../../../core/services/locacao.service';
import { Veiculo } from '../../../domain/veiculo.model';
import { CpfMaskPipe } from '../../../shared/pipes/cpf-mask-pipe';
import { CupomService } from '../../../core/services/cupom.service'; 
import { Cupom } from '../../../domain/cupom.model';

@Component({
  selector: 'app-confirmar-locacao',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatInputModule, MatButtonModule,
    MatIconModule, RouterLink, FormsModule, DatePipe, CurrencyPipe, CpfMaskPipe
  ],
  templateUrl: './confirmar-locacao.component.html',
  styleUrl: './confirmar-locacao.component.scss'
})
export class ConfirmarLocacaoComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private veiculoService = inject(VeiculoService);
  private locacaoService = inject(LocacaoService);
  private cupomService = inject(CupomService); 
  private snackBar = inject(MatSnackBar);
  public authService = inject(AuthService);

  @Input() id?: string;

  veiculo = signal<Veiculo | null>(null);
  dataHoje = new Date(); 
  loading = signal(false);

  cupomCode: string = ''; 
  cupomValidado: boolean = false;
  cupomMensagem: string = '';
  cupom = signal<Cupom | null>(null);

  bloqueioLocacao = signal(false); 
  mensagemBloqueio = '';
  
  ngOnInit() {

    if (this.id) {
      const veiculoId = Number(this.id);

      if (!isNaN(veiculoId)) {
        this.carregarVeiculo(veiculoId);
      } else {
        
        this.snackBar.open('ID de veículo inválido', 'Fechar');
        this.router.navigate(['/locacoes/nova']);
      }
    }

    this.verificarLimiteDeLocacoes();
  }

  async carregarVeiculo(id: number) {
    try {
      const v = await this.veiculoService.buscarPorId(id);
      this.veiculo.set(v);
    } catch(e) {
      this.snackBar.open('Erro ao carregar veículo', 'Fechar');
      this.router.navigate(['/locacoes/nova']);
    }
  }

  async confirmar() {

    if (this.bloqueioLocacao()) return; 
    
    if (!this.veiculo()) return;

    this.loading.set(true);

    const cupomId = (this.cupomValidado && this.cupom()) ? this.cupom()!.id : null;
    
    try {
      const payload = {
          veiculoId: this.veiculo()!.id,
          dataRetirada: this.dataHoje.toISOString().slice(0, 19),
          cupomId: cupomId
      };

      await this.locacaoService.criar(payload);

      this.snackBar.open('Sucesso! Veículo alugado.', 'OK', { duration: 4000 });
      this.router.navigate(['/locacoes/minhas']);

    } catch (e) {
      this.snackBar.open('Erro ao alugar.', 'Fechar');
    } finally {
      this.loading.set(false);
    }
  }

  async verificarLimiteDeLocacoes() {
    try {
      
      await this.locacaoService.listarMinhas();
      
      
      const todasLocacoes = this.locacaoService.minhasLocacoes();

      const locacoesAtivas = todasLocacoes.filter(loc => loc.dataEntrega === null);

      if (locacoesAtivas.length >= 2) {
        this.bloqueioLocacao.set(true);
        this.mensagemBloqueio = `Você possui ${locacoesAtivas.length} locações em andamento. Finalize uma delas para alugar novamente.`;
        
        this.snackBar.open('Atenção! Limite de locações atingido!', 'Ok', { duration: 5000 });
      }
    } catch (e) {
      console.error('Erro ao verificar limite', e);
    }
  }

  async validarCupom() {
    
    this.cupomValidado = false;
    this.cupom.set(null); 
    this.cupomMensagem = '';

    const codigo = this.cupomCode.trim();
    if (!codigo) return;

    this.loading.set(true);
    try {
      const c = await this.cupomService.validar(codigo);
      if(c ){
        this.cupom.set(c); 
        this.cupomValidado = true;
        this.cupomMensagem = `Cupom aplicado!`;
      }
      
    } catch (e) {
      this.cupomMensagem = 'Cupom inválido.';
    } finally {
      this.loading.set(false);
    }
}
}
