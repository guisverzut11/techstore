import React, { useState, useEffect } from 'react';
import { BookOpen, Calculator, Calendar, Lightbulb, Info, Home, Plus, X, Check, AlertCircle, ChevronLeft } from 'lucide-react';

export default function MinhaRotinaEscolar() {
  const [telaAtual, setTelaAtual] = useState('dashboard');
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [disciplinas, setDisciplinas] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [tarefas, setTarefas] = useState([]);
  const [dicasSalvas, setDicasSalvas] = useState([]);
  const [mostrarConfig, setMostrarConfig] = useState(false);

  // Carregar dados do armazenamento local
  useEffect(() => {
    const nome = localStorage.getItem('nomeUsuario') || '';
    const disc = JSON.parse(localStorage.getItem('disciplinas') || '[]');
    const mat = JSON.parse(localStorage.getItem('materias') || '[]');
    const tar = JSON.parse(localStorage.getItem('tarefas') || '[]');
    const dic = JSON.parse(localStorage.getItem('dicasSalvas') || '[]');
    
    setNomeUsuario(nome);
    setDisciplinas(disc);
    setMaterias(mat);
    setTarefas(tar);
    setDicasSalvas(dic);

    // Se não tiver nome, mostrar configuração
    if (!nome) {
      setMostrarConfig(true);
    }
  }, []);

  // Salvar nome do usuário
  const salvarNome = (nome) => {
    setNomeUsuario(nome);
    localStorage.setItem('nomeUsuario', nome);
    setMostrarConfig(false);
  };

  // Dashboard
  const Dashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <h1 className="text-2xl font-bold text-indigo-900 mb-2">
            Olá, {nomeUsuario || 'Estudante'}! 👋
          </h1>
          <p className="text-gray-600">Bem-vindo à sua rotina escolar</p>
          <button 
            onClick={() => setMostrarConfig(true)}
            className="mt-2 text-sm text-indigo-600 hover:underline"
          >
            Alterar nome
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setTelaAtual('notas')}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all transform hover:scale-105"
          >
            <Calculator className="w-10 h-10 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-800">Notas</h3>
            <p className="text-xs text-gray-500 mt-1">Gerencie suas notas</p>
          </button>

          <button
            onClick={() => setTelaAtual('materias')}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all transform hover:scale-105"
          >
            <BookOpen className="w-10 h-10 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-800">Matérias</h3>
            <p className="text-xs text-gray-500 mt-1">Seus horários</p>
          </button>

          <button
            onClick={() => setTelaAtual('tarefas')}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all transform hover:scale-105"
          >
            <Calendar className="w-10 h-10 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-800">Tarefas</h3>
            <p className="text-xs text-gray-500 mt-1">Organize seu estudo</p>
          </button>

          <button
            onClick={() => setTelaAtual('dicas')}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all transform hover:scale-105"
          >
            <Lightbulb className="w-10 h-10 text-yellow-600 mb-3" />
            <h3 className="font-semibold text-gray-800">Dicas IA</h3>
            <p className="text-xs text-gray-500 mt-1">Estude melhor</p>
          </button>
        </div>

        <button
          onClick={() => setTelaAtual('sobre')}
          className="w-full mt-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Info className="w-5 h-5 text-gray-600" />
          <span className="font-semibold text-gray-800">Sobre o App</span>
        </button>
      </div>
    </div>
  );

  // Tela de Notas
  const TelaNotas = () => {
    const [novaDisciplina, setNovaDisciplina] = useState('');
    const [notas, setNotas] = useState({});

    useEffect(() => {
      const notasIniciais = {};
      disciplinas.forEach(d => {
        notasIniciais[d.nome] = d.nota || '';
      });
      setNotas(notasIniciais);
    }, []);

    const adicionarDisciplina = () => {
      if (novaDisciplina.trim()) {
        const novaDisc = { nome: novaDisciplina, nota: '' };
        const updated = [...disciplinas, novaDisc];
        setDisciplinas(updated);
        localStorage.setItem('disciplinas', JSON.stringify(updated));
        setNovaDisciplina('');
      }
    };

    const atualizarNota = (nome, nota) => {
      setNotas({ ...notas, [nome]: nota });
      const updated = disciplinas.map(d => 
        d.nome === nome ? { ...d, nota: parseFloat(nota) || '' } : d
      );
      setDisciplinas(updated);
      localStorage.setItem('disciplinas', JSON.stringify(updated));
    };

    const calcularMedia = () => {
      const notasValidas = disciplinas
        .map(d => d.nota)
        .filter(n => n !== '' && !isNaN(n));
      
      if (notasValidas.length === 0) return null;
      
      const soma = notasValidas.reduce((acc, n) => acc + parseFloat(n), 0);
      return (soma / notasValidas.length).toFixed(2);
    };

    const media = calcularMedia();

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setTelaAtual('dashboard')}
            className="flex items-center gap-2 text-green-700 mb-4 hover:text-green-900"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
            <h2 className="text-2xl font-bold text-green-900 mb-4 flex items-center gap-2">
              <Calculator className="w-7 h-7" />
              Minhas Notas
            </h2>

            <div className="mb-4 flex gap-2">
              <input
                type="text"
                value={novaDisciplina}
                onChange={(e) => setNovaDisciplina(e.target.value)}
                placeholder="Nome da disciplina"
                className="flex-1 px-4 py-2 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                onKeyPress={(e) => e.key === 'Enter' && adicionarDisciplina()}
              />
              <button
                onClick={adicionarDisciplina}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {disciplinas.map((disc, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-green-50 p-3 rounded-lg">
                  <span className="flex-1 font-medium text-gray-800">{disc.nome}</span>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={notas[disc.nome] || ''}
                    onChange={(e) => atualizarNota(disc.nome, e.target.value)}
                    placeholder="Nota"
                    className="w-20 px-3 py-2 border-2 border-green-300 rounded-lg focus:outline-none focus:border-green-500 text-center"
                  />
                </div>
              ))}
            </div>

            {media !== null && (
              <div className={`mt-6 p-4 rounded-lg ${
                parseFloat(media) < 6 
                  ? 'bg-red-100 border-2 border-red-300' 
                  : 'bg-green-100 border-2 border-green-300'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-lg">Média Geral:</span>
                  <span className="text-2xl font-bold">{media}</span>
                </div>
                {parseFloat(media) < 6 && (
                  <div className="mt-2 flex items-start gap-2 text-red-700">
                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">
                      Atenção! Sua média está abaixo de 6.0. É hora de reforçar os estudos!
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Tela de Matérias
  const TelaMaterias = () => {
    const [novaMateria, setNovaMateria] = useState({ nome: '', horario: '', dias: '' });

    const adicionarMateria = () => {
      if (novaMateria.nome.trim() && novaMateria.horario && novaMateria.dias) {
        const updated = [...materias, novaMateria];
        setMaterias(updated);
        localStorage.setItem('materias', JSON.stringify(updated));
        setNovaMateria({ nome: '', horario: '', dias: '' });
      }
    };

    const removerMateria = (idx) => {
      const updated = materias.filter((_, i) => i !== idx);
      setMaterias(updated);
      localStorage.setItem('materias', JSON.stringify(updated));
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setTelaAtual('dashboard')}
            className="flex items-center gap-2 text-blue-700 mb-4 hover:text-blue-900"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-7 h-7" />
              Minhas Matérias
            </h2>

            <div className="mb-4 space-y-2">
              <input
                type="text"
                value={novaMateria.nome}
                onChange={(e) => setNovaMateria({ ...novaMateria, nome: e.target.value })}
                placeholder="Nome da matéria"
                className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                value={novaMateria.horario}
                onChange={(e) => setNovaMateria({ ...novaMateria, horario: e.target.value })}
                placeholder="Horário (ex: 08:00 - 09:30)"
                className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                value={novaMateria.dias}
                onChange={(e) => setNovaMateria({ ...novaMateria, dias: e.target.value })}
                placeholder="Dias (ex: Seg, Qua, Sex)"
                className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={adicionarMateria}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Adicionar Matéria
              </button>
            </div>

            <div className="space-y-3">
              {materias.map((mat, idx) => (
                <div key={idx} className="bg-blue-50 p-4 rounded-lg relative">
                  <button
                    onClick={() => removerMateria(idx)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <h3 className="font-bold text-blue-900 mb-1">{mat.nome}</h3>
                  <p className="text-sm text-gray-600">⏰ {mat.horario}</p>
                  <p className="text-sm text-gray-600">📅 {mat.dias}</p>
                </div>
              ))}
              {materias.length === 0 && (
                <p className="text-center text-gray-500 py-8">
                  Nenhuma matéria cadastrada ainda
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Tela de Tarefas
  const TelaTarefas = () => {
    const [novaTarefa, setNovaTarefa] = useState({ materia: '', descricao: '', data: '', concluida: false });

    const adicionarTarefa = () => {
      if (novaTarefa.materia && novaTarefa.descricao && novaTarefa.data) {
        const updated = [...tarefas, { ...novaTarefa, id: Date.now() }];
        setTarefas(updated);
        localStorage.setItem('tarefas', JSON.stringify(updated));
        setNovaTarefa({ materia: '', descricao: '', data: '', concluida: false });
      }
    };

    const toggleConcluida = (id) => {
      const updated = tarefas.map(t => 
        t.id === id ? { ...t, concluida: !t.concluida } : t
      );
      setTarefas(updated);
      localStorage.setItem('tarefas', JSON.stringify(updated));
    };

    const tarefasOrdenadas = [...tarefas].sort((a, b) => 
      new Date(a.data) - new Date(b.data)
    );

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setTelaAtual('dashboard')}
            className="flex items-center gap-2 text-purple-700 mb-4 hover:text-purple-900"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-purple-900 mb-4 flex items-center gap-2">
              <Calendar className="w-7 h-7" />
              Minhas Tarefas
            </h2>

            <div className="mb-4 space-y-2">
              <input
                type="text"
                value={novaTarefa.materia}
                onChange={(e) => setNovaTarefa({ ...novaTarefa, materia: e.target.value })}
                placeholder="Matéria"
                className="w-full px-4 py-2 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
              />
              <input
                type="text"
                value={novaTarefa.descricao}
                onChange={(e) => setNovaTarefa({ ...novaTarefa, descricao: e.target.value })}
                placeholder="Descrição da tarefa"
                className="w-full px-4 py-2 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
              />
              <input
                type="date"
                value={novaTarefa.data}
                onChange={(e) => setNovaTarefa({ ...novaTarefa, data: e.target.value })}
                className="w-full px-4 py-2 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={adicionarTarefa}
                className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Adicionar Tarefa
              </button>
            </div>

            <div className="space-y-3">
              {tarefasOrdenadas.map((tar) => (
                <div
                  key={tar.id}
                  className={`p-4 rounded-lg border-2 ${
                    tar.concluida 
                      ? 'bg-green-50 border-green-300' 
                      : 'bg-purple-50 border-purple-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleConcluida(tar.id)}
                      className={`mt-1 w-6 h-6 rounded border-2 flex items-center justify-center ${
                        tar.concluida 
                          ? 'bg-green-500 border-green-600' 
                          : 'border-purple-400'
                      }`}
                    >
                      {tar.concluida && <Check className="w-4 h-4 text-white" />}
                    </button>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <span className="font-semibold text-purple-900">{tar.materia}</span>
                        <span className="text-xs text-gray-600">
                          {new Date(tar.data + 'T00:00:00').toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      <p className={`text-sm mt-1 ${tar.concluida ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                        {tar.descricao}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {tarefas.length === 0 && (
                <p className="text-center text-gray-500 py-8">
                  Nenhuma tarefa cadastrada ainda
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Tela de Dicas com IA
  const TelaDicas = () => {
    const [assunto, setAssunto] = useState('');
    const [dicaTexto, setDicaTexto] = useState('');

    const gerarDicasIA = () => {
      const prompt = `Sou estudante do ensino médio e estou estudando ${assunto}. Pode me dar dicas rápidas e práticas para estudar melhor este assunto?`;
      const urlChatGPT = `https://chat.openai.com/?q=${encodeURIComponent(prompt)}`;
      const urlGemini = `https://gemini.google.com/app?q=${encodeURIComponent(prompt)}`;
      
      const escolha = confirm('Escolha a IA:\n\nOK = ChatGPT\nCancelar = Gemini');
      window.open(escolha ? urlChatGPT : urlGemini, '_blank');
    };

    const salvarDica = () => {
      if (assunto && dicaTexto) {
        const novaDica = { assunto, texto: dicaTexto, data: new Date().toISOString() };
        const updated = [...dicasSalvas, novaDica];
        setDicasSalvas(updated);
        localStorage.setItem('dicasSalvas', JSON.stringify(updated));
        setAssunto('');
        setDicaTexto('');
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setTelaAtual('dashboard')}
            className="flex items-center gap-2 text-yellow-700 mb-4 hover:text-yellow-900"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
            <h2 className="text-2xl font-bold text-yellow-900 mb-4 flex items-center gap-2">
              <Lightbulb className="w-7 h-7" />
              Dicas de Estudo com IA
            </h2>

            <div className="space-y-3 mb-4">
              <input
                type="text"
                value={assunto}
                onChange={(e) => setAssunto(e.target.value)}
                placeholder="Ex: Trigonometria, Revolução Francesa..."
                className="w-full px-4 py-2 border-2 border-yellow-200 rounded-lg focus:outline-none focus:border-yellow-500"
              />
              <button
                onClick={gerarDicasIA}
                disabled={!assunto}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                🤖 Gerar Dicas com IA
              </button>
            </div>

            <div className="border-t-2 border-gray-200 pt-4">
              <h3 className="font-semibold text-gray-800 mb-2">Salvar dicas geradas:</h3>
              <textarea
                value={dicaTexto}
                onChange={(e) => setDicaTexto(e.target.value)}
                placeholder="Cole aqui as dicas da IA (opcional)"
                rows="4"
                className="w-full px-4 py-2 border-2 border-yellow-200 rounded-lg focus:outline-none focus:border-yellow-500 resize-none"
              />
              <button
                onClick={salvarDica}
                disabled={!assunto || !dicaTexto}
                className="w-full mt-2 bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                💾 Salvar Dica
              </button>
            </div>
          </div>

          {dicasSalvas.length > 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-yellow-900 mb-3">Dicas Salvas</h3>
              <div className="space-y-3">
                {dicasSalvas.map((dica, idx) => (
                  <div key={idx} className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-900 mb-2">{dica.assunto}</h4>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{dica.texto}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(dica.data).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Tela Sobre
  const TelaSobre = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100 p-4">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => setTelaAtual('dashboard')}
          className="flex items-center gap-2 text-gray-700 mb-4 hover:text-gray-900"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Info className="w-7 h-7" />
            Sobre o App
          </h2>

          <div className="space-y-4">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <h3 className="font-bold text-indigo-900 mb-2">📱 Minha Rotina Escolar</h3>
              <p className="text-sm text-gray-700">
                Aplicativo desenvolvido para auxiliar estudantes na organização de suas atividades escolares.
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-bold text-blue-900 mb-2">🎯 Objetivo</h3>
              <p className="text-sm text-gray-700">
                Facilitar o gerenciamento de notas, matérias e tarefas, além de fornecer acesso rápido a ferramentas de IA para melhorar o aprendizado.
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-bold text-green-900 mb-2">✨ Funcionalidades</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Cálculo automático de médias</li>
                <li>Organização de horários</li>
                <li>Gestão de tarefas</li>
                <li>Dicas de estudo com IA</li>
                <li>Armazenamento local seguro</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-bold text-purple-900 mb-2">👨‍💻 Créditos</h3>
              <p className="text-sm text-gray-700">
                Desenvolvido por: <strong>{nomeUsuario || 'Estudante'}</strong>
              </p>
              <p className="text-xs text-gray-600 mt-2">
                Projeto educacional - 2025
              </p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-bold text-yellow-900 mb-2">💡 Dica</h3>
              <p className="text-sm text-gray-700">
                Todos os seus dados são salvos localmente no seu navegador. Mantenha seus estudos organizados e use a IA para aprender melhor!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Modal de Configuração de Nome
  const ModalNome = () => {
    const [nome, setNome] = useState(nomeUsuario);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full">
          <h2 className="text-2xl font-bold text-indigo-900 mb-4">Bem-vindo! 👋</h2>
          <p className="text-gray-600 mb-4">Como você gostaria de ser chamado?</p>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome"
            className="w-full px-4 py-2 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 mb-4"
            onKeyPress={(e) => e.key === 'Enter' && nome.trim() && salvarNome(nome)}
          />
          <button
            onClick={() => nome.trim() && salvarNome(nome)}
            disabled={!nome.trim()}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
          >
            Começar
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {telaAtual === 'dashboard' && <Dashboard />}
      {telaAtual === 'notas' && <TelaNotas />}
      {telaAtual === 'materias' && <TelaMaterias />}
      {telaAtual === 'tarefas' && <TelaTarefas />}
      {telaAtual === 'dicas' && <TelaDicas />}
      {telaAtual === 'sobre' && <TelaSobre />}
      {mostrarConfig && <ModalNome />}
    </>
  );
}

