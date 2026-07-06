import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VeiculoService } from '../../../core/services/veiculo.service';
import { SituacaoVeiculo } from '../../../domain/veiculo.model';


interface OpcaoSituacao {
  value: SituacaoVeiculo;
  viewValue: string;
}

@Component({
  selector: 'app-cadastro-veiculo',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatCardModule, MatInputModule,
    MatButtonModule, MatSelectModule, MatIconModule, RouterLink
  ],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})

export class CadastroVeiculoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private veiculoService = inject(VeiculoService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  @Input() id?: string;

  idEdicao: number | null = null;
  previewUrl = signal<string>('');
  loading = signal(false);


  opcoesSituacao: OpcaoSituacao[] = [
    { value: 'DISPONIVEL', viewValue: 'Disponível' },
    { value: 'ALUGADO', viewValue: 'Alugado' },
  ];

  form = this.fb.group({
    descricao: ['', Validators.required],
    placa: ['', Validators.required],
    valorDiaria: [0, [Validators.required, Validators.min(1)]],
    situacao: ['DISPONIVEL' as SituacaoVeiculo, Validators.required],
    foto: [''],
    quilometragem: [0, [Validators.required, Validators.min(0)]]

  });

  ngOnInit() {
    if (this.id) {
      const numericId = Number(this.id);
      if (!isNaN(numericId)) {
        this.idEdicao = numericId;
        this.carregarDados(this.idEdicao);
      }
    }
  }

  async carregarDados(id: number) {
    this.loading.set(true);
    try {
      const veiculo = await this.veiculoService.buscarPorId(id);

      this.form.patchValue({
        descricao: veiculo.descricao,
        placa: veiculo.placa,
        valorDiaria: veiculo.valorDiaria,
        situacao: veiculo.situacao,
        foto: veiculo.foto,
        quilometragem: veiculo.quilometragem
      });

      if (veiculo.foto) {
        this.previewUrl.set(veiculo.foto);
      }

    } catch (err) {
      this.snackBar.open('Erro ao carregar veículo.', 'Fechar');
      this.router.navigate(['/veiculos']);
    } finally {
      this.loading.set(false);
    }
  }

  get isReadOnly(): boolean {
    
    return !!this.idEdicao; 
}

  async onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      try {
        const urlCompleta = await this.veiculoService.uploadImagem(file);
        this.form.patchValue({ foto: urlCompleta });
        this.previewUrl.set(urlCompleta);
      } catch (err) {
        this.snackBar.open('Erro ao enviar imagem', 'Fechar');
      }
    }
  }

  async onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);

    try {
      const dados = this.form.getRawValue() as any;

      if (this.idEdicao) {
        await this.veiculoService.atualizar(this.idEdicao, dados);
        this.snackBar.open('Veículo atualizado!', 'OK', { duration: 3000 });
      } else {
        await this.veiculoService.criar(dados);
        this.snackBar.open('Veículo cadastrado!', 'OK', { duration: 3000 });
      }
      this.router.navigate(['/veiculos']);
    } catch (e) {
      this.snackBar.open('Erro ao salvar.', 'Fechar');
    } finally {
      this.loading.set(false);
    }
  }
}
