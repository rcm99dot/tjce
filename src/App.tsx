import { useState } from 'react';
import { subjects } from './data';
import { useProgress } from './hooks/useProgress';
import { cn } from './lib/utils';
import { 
  BookOpen, 
  CheckCircle2, 
  Circle, 
  LayoutDashboard, 
  Menu,
  X,
  Target,
  ChevronRight,
  GraduationCap,
  CalendarDays
} from 'lucide-react';

export default function App() {
  const { progress, toggleProgress, calculateOverallProgress, calculateSubjectProgress } = useProgress();
  const [activeSubjectId, setActiveSubjectId] = useState<string | 'dashboard'>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalTopics = subjects.reduce((acc, curr) => acc + curr.topics.length, 0);
  const overallProgress = calculateOverallProgress(totalTopics);

  const activeSubject = subjects.find(s => s.id === activeSubjectId);

  const examDate = new Date('2026-08-09T00:00:00-03:00');
  const today = new Date();
  const timeDiff = examDate.getTime() - today.getTime();
  const daysLeft = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));

  const renderDashboard = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl p-6 shadow-sm text-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
            <CalendarDays className="h-8 w-8 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Faltam {daysLeft} dias para a prova!</h3>
            <p className="text-indigo-100 mt-1">A prova será no dia 9 de agosto. Mantenha o foco.</p>
          </div>
        </div>
        <div className="text-center bg-white/10 px-6 py-3 rounded-xl border border-white/20 backdrop-blur-sm min-w-[100px]">
          <span className="block text-3xl font-black">{daysLeft}</span>
          <span className="text-xs font-medium text-indigo-100 uppercase tracking-wider">Dias</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Progresso Geral</h2>
            <p className="text-slate-500 mt-1">Acompanhe sua evolução no edital do TJCE</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-3xl font-bold text-indigo-600">{overallProgress}%</span>
              <p className="text-sm text-slate-500 font-medium">Concluído</p>
            </div>
            <div className="h-16 w-16 rounded-full border-4 border-slate-100 flex items-center justify-center relative overflow-hidden">
              <div 
                className="absolute bottom-0 left-0 right-0 bg-indigo-600 transition-all duration-1000 ease-out" 
                style={{ height: `${overallProgress}%` }}
              />
              <Target className="h-6 w-6 text-slate-300 mix-blend-difference z-10" />
            </div>
          </div>
        </div>
        
        <div className="mt-8">
          <div className="w-full bg-slate-100 rounded-full h-3">
            <div 
              className="bg-indigo-600 h-3 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {['Conhecimentos Gerais', 'Conhecimentos Específicos'].map((category) => (
          <div key={category} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-medium text-slate-900 mb-4">{category}</h3>
            <div className="space-y-4">
              {subjects.filter(s => s.category === category).map(subject => {
                const subProgress = calculateSubjectProgress(subject.topics.map(t => t.id));
                return (
                  <button
                    key={subject.id}
                    onClick={() => setActiveSubjectId(subject.id)}
                    className="w-full group text-left"
                  >
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">
                        {subject.title}
                      </span>
                      <span className="text-slate-500 font-medium">{subProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div 
                        className="bg-indigo-500 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${subProgress}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSubject = () => {
    if (!activeSubject) return null;
    
    const fields = [
      { key: 'teoria', label: 'Teoria' },
      { key: 'questoes', label: 'Questões' },
      { key: 'cards', label: 'Cards' },
      { key: 'r1', label: 'R1' },
      { key: 'r2', label: 'R2' },
      { key: 'r3', label: 'R3' },
    ] as const;

    const subProgress = calculateSubjectProgress(activeSubject.topics.map(t => t.id));

    return (
      <div className="animate-in fade-in duration-500">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-indigo-600 font-medium mb-1">
                <BookOpen className="h-4 w-4" />
                <span>{activeSubject.category}</span>
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">{activeSubject.title}</h2>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-lg">
              <span className="text-sm text-slate-600 font-medium">Progresso da matéria</span>
              <span className="text-xl font-bold text-indigo-600">{subProgress}%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="py-4 px-6 font-medium text-slate-600 text-sm">Assunto</th>
                  {fields.map(f => (
                    <th key={f.key} className="py-4 px-4 font-medium text-slate-600 text-sm text-center w-20">
                      {f.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeSubject.topics.map((topic) => {
                  const topicState = progress[topic.id] || {};
                  
                  return (
                    <tr key={topic.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6 text-sm text-slate-800 leading-relaxed pr-8">
                        {topic.title}
                      </td>
                      {fields.map(f => {
                        const isDone = !!topicState[f.key];
                        return (
                          <td key={f.key} className="py-4 px-4 text-center">
                            <button
                              onClick={() => toggleProgress(topic.id, f.key)}
                              className="p-1 rounded-full hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
                              title={`Marcar ${f.label}`}
                            >
                              {isDone ? (
                                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                              ) : (
                                <Circle className="h-6 w-6 text-slate-300 hover:text-slate-400" />
                              )}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex-shrink-0 flex flex-col",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-16 flex items-center px-6 border-b border-slate-100 justify-between lg:justify-start">
          <div className="flex items-center gap-2 text-indigo-600">
            <GraduationCap className="h-6 w-6" />
            <span className="font-bold text-lg tracking-tight text-slate-900">Edital TJCE</span>
          </div>
          <button 
            className="lg:hidden p-2 -mr-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
          <div>
            <button
              onClick={() => {
                setActiveSubjectId('dashboard');
                setIsMobileMenuOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                activeSubjectId === 'dashboard' 
                  ? "bg-indigo-50 text-indigo-700" 
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <LayoutDashboard className="h-5 w-5" />
              Visão Geral
            </button>
          </div>

          <div>
            <h4 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Conhecimentos Gerais
            </h4>
            <div className="space-y-1">
              {subjects.filter(s => s.category === 'Conhecimentos Gerais').map(subject => (
                <button
                  key={subject.id}
                  onClick={() => {
                    setActiveSubjectId(subject.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
                    activeSubjectId === subject.id
                      ? "bg-indigo-50 text-indigo-700 font-medium"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <span className="truncate mr-2 text-left">{subject.title}</span>
                  {activeSubjectId === subject.id && <ChevronRight className="h-4 w-4 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Conhecimentos Específicos
            </h4>
            <div className="space-y-1">
              {subjects.filter(s => s.category === 'Conhecimentos Específicos').map(subject => (
                <button
                  key={subject.id}
                  onClick={() => {
                    setActiveSubjectId(subject.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
                    activeSubjectId === subject.id
                      ? "bg-indigo-50 text-indigo-700 font-medium"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <span className="truncate mr-2 text-left">{subject.title}</span>
                  {activeSubjectId === subject.id && <ChevronRight className="h-4 w-4 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 lg:px-8 justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-medium text-slate-900 hidden sm:block">
              Técnico Judiciário - Área Judiciária
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100">
              <CalendarDays className="h-4 w-4" />
              <span>{daysLeft} dias restantes</span>
            </div>
            <span>Progresso Total: <span className="text-indigo-600">{overallProgress}%</span></span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">
            {activeSubjectId === 'dashboard' ? renderDashboard() : renderSubject()}
          </div>
        </div>
      </main>
    </div>
  );
}
