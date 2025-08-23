import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FRAGRANCE_NOTES, findMatchingPerfumes, Perfume } from '@/data/perfumes';
import { Sparkles, Heart, Star, Store, User, Users } from 'lucide-react';

// Import perfume images - real photos
import ameeratAlArab from '@/assets/perfume-ameerat-al-arab.jpg';
import clubDeNuit from '@/assets/perfume-club-de-nuit.jpg';
import clubDeNuitLimited from '@/assets/perfume-club-de-nuit-limited.jpg';
import khamrahLattafa from '@/assets/perfume-khamrah-lattafa.jpg';
import yaraLattafa from '@/assets/perfume-yara-lattafa.jpg';
import perfumeCollection1 from '@/assets/perfume-collection-1.jpg';
import perfumeCollection2 from '@/assets/perfume-collection-2.jpg';
import perfumeCollection3 from '@/assets/perfume-collection-3.jpg';

interface ScentPaletteFinderProps {}

// Array of real perfume images to rotate through
const perfumeImages = [
  ameeratAlArab,
  clubDeNuit,
  clubDeNuitLimited,
  khamrahLattafa,
  yaraLattafa,
  perfumeCollection1,
  perfumeCollection2,
  perfumeCollection3
];

// Function to get consistent image for each perfume based on its ID
const getPerfumeImage = (perfumeId: string): string => {
  const index = perfumeId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % perfumeImages.length;
  return perfumeImages[index];
};

export function ScentPaletteFinder({}: ScentPaletteFinderProps) {
  const [selectedGender, setSelectedGender] = useState<string>('');
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [matchingPerfumes, setMatchingPerfumes] = useState<Perfume[]>([]);
  const [showResults, setShowResults] = useState(false);

  const toggleNote = (note: string) => {
    if (selectedNotes.includes(note)) {
      setSelectedNotes(selectedNotes.filter(n => n !== note));
    } else if (selectedNotes.length < 5) {
      setSelectedNotes([...selectedNotes, note]);
    }
  };

  const findMyPerfume = () => {
    if (selectedNotes.length === 5) {
      const matches = findMatchingPerfumes(selectedNotes, selectedGender);
      setMatchingPerfumes(matches);
      setShowResults(true);
    }
  };

  const resetSelection = () => {
    setSelectedGender('');
    setSelectedNotes([]);
    setMatchingPerfumes([]);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-primary px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in">
              <Store className="h-6 w-6 text-gold" />
              <h3 className="text-xl md:text-2xl font-bold text-gold">lalashop</h3>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-gold bg-clip-text text-transparent mb-4">
              Seus Perfumes Ideais
            </h1>
            <p className="text-gold-light text-lg mb-8">
              Encontramos {matchingPerfumes.length} perfumes perfeitos para você
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => setShowResults(false)} variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black">
                <Sparkles className="mr-2 h-4 w-4" />
                Alterar Notas
              </Button>
              <Button onClick={resetSelection} variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black">
                <User className="mr-2 h-4 w-4" />
                Trocar Gênero
              </Button>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gold mb-4">Suas notas selecionadas:</h3>
            <div className="flex flex-wrap gap-2">
              {selectedNotes.map((note) => (
                <Badge key={note} className="bg-gold text-black px-3 py-1">
                  {note}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchingPerfumes.map((perfume, index) => {
              const matchingNotesCount = perfume.notes.filter(note => selectedNotes.includes(note)).length;
              const matchingNotesList = perfume.notes.filter(note => selectedNotes.includes(note));
              
              return (
                <Card key={perfume.id} className="bg-gradient-card border-gold/20 shadow-card hover:shadow-gold transition-all duration-300 animate-fade-in overflow-hidden" 
                      style={{animationDelay: `${index * 0.1}s`}}>
                  {/* Perfume Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={getPerfumeImage(perfume.id)} 
                      alt={`Perfume ${perfume.name}`}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 flex items-center gap-1 text-gold bg-black/50 px-2 py-1 rounded-full">
                      {Array.from({length: matchingNotesCount}).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <CardHeader className="pb-3">
                    <div>
                      <CardTitle className="text-gold text-lg mb-1">{perfume.name}</CardTitle>
                      <p className="text-gold-light text-sm">{perfume.brand} • {perfume.size}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="border-gold/30 text-gold-light text-xs">
                          {perfume.gender}
                        </Badge>
                        <Badge variant="outline" className="border-gold/30 text-gold-light text-xs">
                          {perfume.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-gold-light text-sm mb-2">Notas que combinam:</p>
                        <div className="flex flex-wrap gap-1">
                          {matchingNotesList.map((note) => (
                            <Badge key={note} className="bg-gold/20 text-gold text-xs px-2 py-1">
                              <Heart className="mr-1 h-3 w-3 fill-current" />
                              {note}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-gold-light text-sm mb-2">Outras notas:</p>
                        <div className="flex flex-wrap gap-1">
                          {perfume.notes.filter(note => !selectedNotes.includes(note)).map((note) => (
                            <Badge key={note} variant="outline" className="border-gold/20 text-gold-light text-xs px-2 py-1">
                              {note}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {matchingPerfumes.length === 0 && (
            <Card className="bg-gradient-card border-gold/20 shadow-card text-center py-12">
              <CardContent>
                <Sparkles className="h-16 w-16 text-gold mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gold mb-2">Nenhum perfume encontrado</h3>
                <p className="text-gold-light mb-4">
                  Infelizmente não encontramos perfumes com pelo menos 2 das notas selecionadas.
                </p>
                <Button onClick={resetSelection} className="bg-gradient-gold text-black hover:opacity-90">
                  Tentar Novamente
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    );
  }

  // Gender selection screen
  if (!selectedGender) {
    return (
      <div className="min-h-screen bg-gradient-primary px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in">
              <Store className="h-8 w-8 text-gold" />
              <h2 className="text-2xl md:text-3xl font-bold text-gold">lalashop</h2>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-gold bg-clip-text text-transparent mb-4 animate-fade-in">
              Scent Palette Finder
            </h1>
            <p className="text-gold-light text-lg mb-2 animate-fade-in" style={{animationDelay: "0.2s"}}>
              Primeiro, escolha o tipo de perfume
            </p>
            <p className="text-muted-foreground animate-fade-in" style={{animationDelay: "0.4s"}}>
              Selecione entre perfumes masculinos, femininos ou todos
            </p>
          </div>

          <Card className="bg-gradient-card border-gold/20 shadow-luxury mb-8 animate-fade-in" style={{animationDelay: '0.6s'}}>
            <CardHeader>
              <CardTitle className="text-gold flex items-center justify-center gap-2">
                <Users className="h-5 w-5" />
                Escolha o gênero dos perfumes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <Button
                  onClick={() => setSelectedGender('masculino')}
                  className="h-24 bg-gradient-card border-2 border-gold/30 text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300 flex flex-col items-center gap-2"
                  variant="outline"
                >
                  <User className="h-8 w-8" />
                  <span className="text-lg font-semibold">Masculino</span>
                </Button>

                <Button
                  onClick={() => setSelectedGender('feminino')}
                  className="h-24 bg-gradient-card border-2 border-gold/30 text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300 flex flex-col items-center gap-2"
                  variant="outline"
                >
                  <Heart className="h-8 w-8" />
                  <span className="text-lg font-semibold">Feminino</span>
                </Button>

                <Button
                  onClick={() => setSelectedGender('todos')}
                  className="h-24 bg-gradient-card border-2 border-gold/30 text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300 flex flex-col items-center gap-2"
                  variant="outline"
                >
                  <Users className="h-8 w-8" />
                  <span className="text-lg font-semibold">Todos</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary px-4 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in">
            <Store className="h-8 w-8 text-gold" />
            <h2 className="text-2xl md:text-3xl font-bold text-gold">lalashop</h2>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-gold bg-clip-text text-transparent mb-4 animate-fade-in">
            Scent Palette Finder
          </h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Badge className="bg-gold text-black px-3 py-1 capitalize">
              {selectedGender === 'todos' ? 'Todos os perfumes' : `Perfumes ${selectedGender}s`}
            </Badge>
            <Button 
              onClick={() => setSelectedGender('')} 
              variant="ghost" 
              size="sm"
              className="text-gold-light hover:text-gold"
            >
              Alterar
            </Button>
          </div>
          <p className="text-gold-light text-lg mb-2 animate-fade-in" style={{animationDelay: "0.2s"}}>
            Descubra o perfume perfeito para você
          </p>
          <p className="text-muted-foreground animate-fade-in" style={{animationDelay: "0.4s"}}>
            Selecione exatamente 5 notas olfativas que mais te agradam
          </p>
        </div>

        <Card className="bg-gradient-card border-gold/20 shadow-luxury mb-8 animate-fade-in" style={{animationDelay: '0.6s'}}>
          <CardHeader>
            <CardTitle className="text-gold flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5" />
              Escolha suas 5 notas favoritas ({selectedNotes.length}/5)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {FRAGRANCE_NOTES.map((note) => {
                const isSelected = selectedNotes.includes(note);
                const canSelect = selectedNotes.length < 5 || isSelected;
                
                return (
                  <Button
                    key={note}
                    variant={isSelected ? "default" : "outline"}
                    className={`
                      ${isSelected 
                        ? 'bg-gradient-gold text-black shadow-gold animate-glow' 
                        : canSelect 
                          ? 'border-gold/30 text-gold hover:border-gold hover:bg-gold/10' 
                          : 'border-muted/20 text-muted-foreground opacity-50 cursor-not-allowed'
                      }
                      transition-all duration-300
                    `}
                    onClick={() => toggleNote(note)}
                    disabled={!canSelect}
                  >
                    {note}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {selectedNotes.length > 0 && (
          <Card className="bg-gradient-card border-gold/20 shadow-card mb-8 animate-fade-in">
            <CardContent className="pt-6">
              <h3 className="text-gold mb-4">Notas selecionadas:</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {selectedNotes.map((note) => (
                  <Badge key={note} className="bg-gold text-black px-3 py-1 cursor-pointer hover:opacity-80" onClick={() => toggleNote(note)}>
                    {note} ✕
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Button
          onClick={findMyPerfume}
          disabled={selectedNotes.length !== 5}
          className={`
            px-8 py-3 text-lg font-semibold transition-all duration-300
            ${selectedNotes.length === 5 
              ? 'bg-gradient-gold text-black hover:opacity-90 shadow-gold animate-glow' 
              : 'bg-muted text-muted-foreground cursor-not-allowed'
            }
          `}
        >
          <Sparkles className="mr-2 h-5 w-5" />
          {selectedNotes.length === 5 ? 'Encontrar Meu Perfume' : `Selecione ${5 - selectedNotes.length} notas`}
        </Button>
      </div>
    </div>
  );
}