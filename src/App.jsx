import React, { useState } from 'react';

const App = () => {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [selectedArena, setSelectedArena] = useState(null);
  const [player1, setPlayer1] = useState(null);
  const [player2, setPlayer2] = useState(null);
  const [selectingPlayer, setSelectingPlayer] = useState(1);
  const [gameStarted, setGameStarted] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  // Real BBNaija Season 9 housemates with actual photos
  const housemates = [
    { 
      id: 1, 
      name: "KellyRae", 
      nickname: "The Champion", 
      style: "Balanced", 
      power: 85, 
      speed: 78, 
      defense: 88, 
      special: "Victory Anthem", 
      votes: "3.5M", 
      color: "#F39C12",
      avatar: "https://dailypost.ng/wp-content/uploads/2024/10/kellyrae.jpg",
      fallbackColor: "#8B5A2B"
    },
    { 
      id: 2, 
      name: "Wanni", 
      nickname: "Twin Flame", 
      style: "Aggressive", 
      power: 90, 
      speed: 88, 
      defense: 65, 
      special: "Double Trouble", 
      votes: "3.2M", 
      color: "#E91E63",
      avatar: "https://dailypost.ng/wp-content/uploads/2024/08/wanni.jpg",
      fallbackColor: "#6B4423"
    },
    { 
      id: 3, 
      name: "Onyeka", 
      nickname: "Legal Eagle", 
      style: "Technical", 
      power: 75, 
      speed: 82, 
      defense: 85, 
      special: "Objection!", 
      votes: "2.8M", 
      color: "#9B59B6",
      avatar: "https://dailypost.ng/wp-content/uploads/2024/08/onyeka.jpg",
      fallbackColor: "#5D4037"
    },
    { 
      id: 4, 
      name: "Victoria", 
      nickname: "Shatoria Queen", 
      style: "Evasive", 
      power: 70, 
      speed: 92, 
      defense: 72, 
      special: "Runway Rush", 
      votes: "2.1M", 
      color: "#00BCD4",
      avatar: "https://dailypost.ng/wp-content/uploads/2024/08/victoria.jpg",
      fallbackColor: "#4E342E"
    },
    { 
      id: 5, 
      name: "Ozee", 
      nickname: "Mbadiwe Twin", 
      style: "Power", 
      power: 92, 
      speed: 70, 
      defense: 80, 
      special: "Twin Surge", 
      votes: "1.9M", 
      color: "#4CAF50",
      avatar: "https://dailypost.ng/wp-content/uploads/2024/08/ozee.jpg",
      fallbackColor: "#3E2723"
    },
    { 
      id: 6, 
      name: "Nelly", 
      nickname: "Chef Special", 
      style: "Counter", 
      power: 78, 
      speed: 75, 
      defense: 90, 
      special: "Spice Attack", 
      votes: "2.4M", 
      color: "#FF5722",
      avatar: "https://dailypost.ng/wp-content/uploads/2024/08/nelly.jpg",
      fallbackColor: "#5D4037"
    },
  ];

  const arenas = [
    { 
      id: 1, 
      name: "The Arena", 
      description: "Main battleground where legends clash", 
      intensity: "High",
      gradient: "from-red-900 via-orange-900 to-yellow-900"
    },
    { 
      id: 2, 
      name: "Head of House Suite", 
      description: "Luxurious combat in style", 
      intensity: "Medium",
      gradient: "from-purple-900 via-indigo-900 to-blue-900"
    },
    { 
      id: 3, 
      name: "The Garden", 
      description: "Open air showdown under the stars", 
      intensity: "Medium",
      gradient: "from-green-900 via-teal-900 to-cyan-900"
    },
    { 
      id: 4, 
      name: "Diary Room", 
      description: "Intimate 1v1 - nowhere to hide", 
      intensity: "Extreme",
      gradient: "from-gray-900 via-slate-800 to-zinc-900"
    },
  ];

  const handleCharacterSelect = (character) => {
    setSelectedCharacter(character);
    if (selectingPlayer === 1) {
      setPlayer1(character);
    } else {
      setPlayer2(character);
    }
  };

  const confirmSelection = () => {
    if (selectingPlayer === 1 && player1) {
      setSelectingPlayer(2);
      setSelectedCharacter(null);
    } else if (selectingPlayer === 2 && player2 && selectedArena) {
      setGameStarted(true);
    }
  };

  const resetGame = () => {
    setPlayer1(null);
    setPlayer2(null);
    setSelectedCharacter(null);
    setSelectedArena(null);
    setSelectingPlayer(1);
    setGameStarted(false);
  };

  const goToMainMenu = () => {
    resetGame();
    setShowIntro(true);
  };

  const StatBar = ({ value, color }) => (
    <div className="h-1.5 sm:h-2 bg-gray-800 rounded-full overflow-hidden w-full">
      <div 
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${value}%`, background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
      />
    </div>
  );

  // Character Avatar Component with fallback
  const CharacterAvatar = ({ character, size = "medium", className = "" }) => {
    const [imgError, setImgError] = useState(false);
    
    const sizeClasses = {
      tiny: "w-8 h-8",
      small: "w-10 h-10 sm:w-12 sm:h-12",
      medium: "w-16 h-16 sm:w-20 sm:h-20",
      large: "w-full h-full",
      xlarge: "w-28 h-28 sm:w-36 sm:h-36"
    };

    if (imgError) {
      return (
        <div 
          className={`${sizeClasses[size]} ${className} flex items-center justify-center font-black text-white text-xl sm:text-2xl`}
          style={{ background: `linear-gradient(135deg, ${character.color}, ${character.fallbackColor || character.color}dd)` }}
        >
          {character.name.charAt(0)}
        </div>
      );
    }

    return (
      <img 
        src={character.avatar} 
        alt={character.name}
        className={`${sizeClasses[size]} ${className} object-cover`}
        onError={() => setImgError(true)}
      />
    );
  };

  // Intro Screen
  if (showIntro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 flex items-center justify-center relative overflow-hidden px-4">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="text-center z-10 w-full max-w-lg">
          {/* Logo */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-1">
              <span className="bg-gradient-to-r from-blue-400 via-white to-blue-400 bg-clip-text text-transparent">BIG BROTHER</span>
            </h1>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400 bg-clip-text text-transparent">NAIJA</span>
            </h1>
            <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3">
              <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-blue-500" />
              <span className="text-sm sm:text-lg tracking-[0.2em] sm:tracking-[0.3em] text-blue-400 font-light">THE GAME</span>
              <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-blue-500" />
            </div>
          </div>
          
          {/* Character preview */}
          <div className="flex justify-center gap-1 sm:gap-2 mb-6 sm:mb-8 px-2">
            {housemates.map((char, i) => (
              <div 
                key={char.id}
                className="w-11 h-11 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 animate-pulse flex-shrink-0"
                style={{ 
                  borderColor: char.color,
                  animationDelay: `${i * 0.15}s`,
                  boxShadow: `0 0 15px ${char.color}50`
                }}
              >
                <CharacterAvatar character={char} size="small" className="w-full h-full" />
              </div>
            ))}
          </div>
          
          <p className="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base px-4">
            Choose your favourite housemate.<br className="sm:hidden" /> Battle for supremacy.
          </p>
          
          <button
            onClick={() => setShowIntro(false)}
            className="w-full sm:w-auto px-8 sm:px-12 py-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl font-bold text-lg sm:text-xl tracking-wide text-white hover:from-blue-500 hover:to-blue-400 transition-all duration-300 active:scale-95"
          >
            PRESS START
          </button>
          
          <div className="mt-8 sm:mt-12 flex items-center justify-center gap-3 sm:gap-6 text-gray-500 text-xs sm:text-sm flex-wrap">
            <span>A concept by</span>
            <span className="text-white font-bold tracking-wide">TEPIDA</span>
            <span>×</span>
            <span className="text-white font-bold tracking-wide">MULTICHOICE</span>
          </div>
        </div>
      </div>
    );
  }

  // Battle Screen
  if (gameStarted && player1 && player2) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 flex flex-col relative overflow-hidden">
        {/* Arena background effect */}
        <div className={`absolute inset-0 bg-gradient-to-br ${selectedArena?.gradient || 'from-gray-900 to-black'} opacity-50`} />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(${player1.color}15 1px, transparent 1px), radial-gradient(${player2.color}15 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 15px 15px'
        }} />
        
        {/* Header */}
        <div className="relative z-10 p-3 sm:p-4 text-center border-b border-white/10 bg-black/30">
          <p className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">{selectedArena?.name}</p>
        </div>
        
        {/* Battle Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-3 sm:p-4 relative z-10">
          <div className="w-full max-w-2xl">
            {/* VS Display */}
            <div className="flex items-center justify-between gap-2 sm:gap-6">
              {/* Player 1 */}
              <div className="flex-1 text-center">
                <div className="relative inline-block">
                  <div 
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl sm:rounded-2xl overflow-hidden"
                    style={{ 
                      border: `3px solid ${player1.color}`,
                      boxShadow: `0 0 30px ${player1.color}60`
                    }}
                  >
                    <CharacterAvatar character={player1} size="large" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold bg-blue-500 text-white">
                    P1
                  </div>
                </div>
                <h2 className="text-lg sm:text-2xl font-black text-white mt-3 sm:mt-4">{player1.name}</h2>
                <p className="text-gray-400 text-xs">{player1.nickname}</p>
                
                {/* Health bar */}
                <div className="mt-2 sm:mt-3 px-2">
                  <div className="h-2 sm:h-3 bg-gray-800 rounded-full overflow-hidden border border-white/20">
                    <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 w-full" />
                  </div>
                </div>
                
                {/* Stats */}
                <div className="mt-2 flex justify-center gap-2 sm:gap-3 text-xs">
                  <span className="text-red-400">{player1.power}P</span>
                  <span className="text-blue-400">{player1.speed}S</span>
                  <span className="text-green-400">{player1.defense}D</span>
                </div>
              </div>
              
              {/* VS */}
              <div className="flex-shrink-0">
                <div className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 to-yellow-600 animate-pulse">
                  VS
                </div>
              </div>
              
              {/* Player 2 */}
              <div className="flex-1 text-center">
                <div className="relative inline-block">
                  <div 
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl sm:rounded-2xl overflow-hidden"
                    style={{ 
                      border: `3px solid ${player2.color}`,
                      boxShadow: `0 0 30px ${player2.color}60`
                    }}
                  >
                    <CharacterAvatar character={player2} size="large" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold bg-red-500 text-white">
                    P2
                  </div>
                </div>
                <h2 className="text-lg sm:text-2xl font-black text-white mt-3 sm:mt-4">{player2.name}</h2>
                <p className="text-gray-400 text-xs">{player2.nickname}</p>
                
                {/* Health bar */}
                <div className="mt-2 sm:mt-3 px-2">
                  <div className="h-2 sm:h-3 bg-gray-800 rounded-full overflow-hidden border border-white/20">
                    <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 w-full" />
                  </div>
                </div>
                
                {/* Stats */}
                <div className="mt-2 flex justify-center gap-2 sm:gap-3 text-xs">
                  <span className="text-red-400">{player2.power}P</span>
                  <span className="text-blue-400">{player2.speed}S</span>
                  <span className="text-green-400">{player2.defense}D</span>
                </div>
              </div>
            </div>
            
            {/* Fight Banner */}
            <div className="mt-6 sm:mt-10 text-center">
              <div className="inline-block px-6 sm:px-10 py-2 sm:py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg transform -skew-x-6">
                <span className="text-xl sm:text-3xl font-black text-white tracking-wider transform skew-x-6 inline-block">
                  FIGHT!
                </span>
              </div>
              <p className="text-gray-500 text-xs sm:text-sm mt-3">Battle gameplay coming soon...</p>
            </div>
          </div>
        </div>
        
        {/* Bottom buttons */}
        <div className="relative z-10 p-3 sm:p-4 border-t border-white/10 bg-black/30">
          <div className="flex gap-2 sm:gap-3 max-w-md mx-auto">
            <button
              onClick={resetGame}
              className="flex-1 py-2.5 sm:py-3 bg-white/10 border border-white/20 rounded-xl font-bold text-white text-xs sm:text-sm hover:bg-white/20 transition-all active:scale-95"
            >
              REMATCH
            </button>
            <button
              onClick={goToMainMenu}
              className="flex-1 py-2.5 sm:py-3 bg-white/10 border border-white/20 rounded-xl font-bold text-white text-xs sm:text-sm hover:bg-white/20 transition-all active:scale-95"
            >
              MAIN MENU
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Character Select Screen - Mobile First
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 px-3 py-2 flex items-center justify-between border-b border-white/10 bg-black/80 backdrop-blur-sm">
        <div className="flex items-center gap-1">
          <span className="text-sm sm:text-base font-black tracking-wider bg-gradient-to-r from-blue-400 via-white to-blue-400 bg-clip-text text-transparent">
            BBN
          </span>
          <span className="text-xs text-blue-400/80">GAME</span>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-full border border-yellow-500/30">
            <span className="text-yellow-400 text-xs font-bold">₦125K</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-full border border-blue-500/30">
            <span className="text-blue-400 text-xs font-bold">850💎</span>
          </div>
        </div>
      </header>

      {/* Player Selection Bar */}
      <div className="sticky top-10 z-10 px-3 py-2 bg-black/60 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center justify-center gap-3">
          {/* P1 */}
          <div className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all ${selectingPlayer === 1 ? 'bg-blue-500/30 border border-blue-500/50' : 'bg-white/5'}`}>
            <span className="text-xs font-bold text-blue-400">P1</span>
            {player1 ? (
              <div 
                className="w-7 h-7 rounded-lg overflow-hidden border-2"
                style={{ borderColor: player1.color }}
              >
                <CharacterAvatar character={player1} size="tiny" className="w-full h-full" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-lg border-2 border-dashed border-gray-600 flex items-center justify-center">
                <span className="text-gray-600 text-xs">?</span>
              </div>
            )}
          </div>
          
          <span className="text-lg font-black text-white/20">VS</span>
          
          {/* P2 */}
          <div className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all ${selectingPlayer === 2 ? 'bg-red-500/30 border border-red-500/50' : 'bg-white/5'}`}>
            {player2 ? (
              <div 
                className="w-7 h-7 rounded-lg overflow-hidden border-2"
                style={{ borderColor: player2.color }}
              >
                <CharacterAvatar character={player2} size="tiny" className="w-full h-full" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-lg border-2 border-dashed border-gray-600 flex items-center justify-center">
                <span className="text-gray-600 text-xs">?</span>
              </div>
            )}
            <span className="text-xs font-bold text-red-400">P2</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto pb-20">
        {/* Instructions */}
        <div className="px-4 py-3 text-center">
          <h2 className="text-sm sm:text-base font-bold text-gray-300">
            {selectingPlayer === 1 ? "PLAYER 1 - CHOOSE YOUR FIGHTER" : "PLAYER 2 - CHOOSE YOUR FIGHTER"}
          </h2>
        </div>

        {/* Character Grid */}
        <div className="px-3 pb-3">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {housemates.map((character) => {
              const isSelected = selectedCharacter?.id === character.id;
              const isPlayer1 = player1?.id === character.id;
              const isPlayer2 = player2?.id === character.id;
              const isLocked = (selectingPlayer === 2 && isPlayer1);
              
              return (
                <button
                  key={character.id}
                  onClick={() => !isLocked && handleCharacterSelect(character)}
                  disabled={isLocked}
                  className={`relative rounded-xl overflow-hidden transition-all duration-200 active:scale-95 ${
                    isSelected ? 'ring-2 ring-yellow-400 ring-offset-2 ring-offset-gray-900' : ''
                  } ${isLocked ? 'opacity-40 grayscale' : ''}`}
                  style={{ 
                    background: `linear-gradient(135deg, ${character.color}30, ${character.color}10)`,
                    border: `2px solid ${character.color}60`
                  }}
                >
                  {/* Character Image */}
                  <div className="aspect-square relative overflow-hidden">
                    <CharacterAvatar character={character} size="large" className="w-full h-full" />
                    
                    {/* Color overlay */}
                    <div 
                      className="absolute inset-0 mix-blend-overlay pointer-events-none"
                      style={{ background: `linear-gradient(135deg, ${character.color}30, transparent)` }}
                    />
                    
                    {/* Bottom gradient */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: `linear-gradient(to top, ${character.color}ee 0%, ${character.color}80 15%, transparent 50%)` }}
                    />
                    
                    {/* Glow effect */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{ boxShadow: `inset 0 0 30px ${character.color}50` }}
                    />
                    
                    {/* Vote badge */}
                    <div className="absolute top-1.5 right-1.5 bg-black/70 px-1.5 py-0.5 rounded-full flex items-center gap-1">
                      <span className="text-red-500 text-xs">❤</span>
                      <span className="text-xs font-bold text-white">{character.votes}</span>
                    </div>

                    {/* Player indicator */}
                    {(isPlayer1 || isPlayer2) && (
                      <div className={`absolute top-1.5 left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                        isPlayer1 ? 'bg-blue-500' : 'bg-red-500'
                      }`}>
                        {isPlayer1 ? '1' : '2'}
                      </div>
                    )}
                  </div>
                  
                  {/* Character info */}
                  <div className="p-2 bg-black/70">
                    <p className="font-bold text-sm truncate">{character.name}</p>
                    <p className="text-xs text-gray-400 truncate">{character.nickname}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Character Details */}
        {selectedCharacter && (
          <div className="px-3 pb-3">
            <div 
              className="rounded-xl p-3 border"
              style={{ 
                background: `linear-gradient(135deg, ${selectedCharacter.color}15, transparent)`,
                borderColor: `${selectedCharacter.color}40`
              }}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden flex-shrink-0"
                  style={{ border: `2px solid ${selectedCharacter.color}` }}
                >
                  <CharacterAvatar character={selectedCharacter} size="large" className="w-full h-full" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-black">{selectedCharacter.name}</h3>
                  <p className="text-xs text-gray-400">"{selectedCharacter.nickname}"</p>
                  
                  {/* Stats */}
                  <div className="mt-2 space-y-1.5">
                    <div>
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className="text-gray-500">PWR</span>
                        <span className="font-bold text-red-400">{selectedCharacter.power}</span>
                      </div>
                      <StatBar value={selectedCharacter.power} color="#EF4444" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className="text-gray-500">SPD</span>
                        <span className="font-bold text-blue-400">{selectedCharacter.speed}</span>
                      </div>
                      <StatBar value={selectedCharacter.speed} color="#3B82F6" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className="text-gray-500">DEF</span>
                        <span className="font-bold text-green-400">{selectedCharacter.defense}</span>
                      </div>
                      <StatBar value={selectedCharacter.defense} color="#10B981" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Special Move */}
              <div className="mt-2 px-2 py-1.5 bg-yellow-500/10 rounded-lg border border-yellow-500/30 flex items-center gap-2">
                <span className="text-yellow-400 text-xs">⚡</span>
                <span className="text-xs font-bold">{selectedCharacter.special}</span>
              </div>
            </div>
          </div>
        )}

        {/* Arena Selection - Only shows for P2 */}
        {selectingPlayer === 2 && (
          <div className="px-3 pb-3">
            <h3 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Select Arena</h3>
            <div className="grid grid-cols-2 gap-2">
              {arenas.map((arena) => (
                <button
                  key={arena.id}
                  onClick={() => setSelectedArena(arena)}
                  className={`relative rounded-xl overflow-hidden text-left transition-all active:scale-95 ${
                    selectedArena?.id === arena.id 
                      ? 'ring-2 ring-blue-400 ring-offset-1 ring-offset-gray-900' 
                      : ''
                  }`}
                >
                  <div className={`h-16 sm:h-20 bg-gradient-to-br ${arena.gradient} p-2.5 flex flex-col justify-end`}>
                    <p className="font-bold text-xs sm:text-sm text-white leading-tight">{arena.name}</p>
                    <p className="text-xs text-white/50 truncate">{arena.intensity}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Button */}
      {selectedCharacter && (
        <div className="fixed bottom-0 left-0 right-0 p-3 border-t border-white/10 bg-black/90 backdrop-blur-sm">
          <button 
            onClick={confirmSelection}
            disabled={selectingPlayer === 2 && !selectedArena}
            className="w-full py-3 rounded-xl font-bold text-sm sm:text-base transition-all active:scale-95 disabled:opacity-50"
            style={{ 
              background: `linear-gradient(135deg, ${selectedCharacter.color}, ${selectedCharacter.color}bb)`,
              boxShadow: `0 4px 15px ${selectedCharacter.color}50`
            }}
          >
            {selectingPlayer === 1 ? '✓ CONFIRM P1' : (selectedArena ? '⚔️ START BATTLE!' : 'SELECT AN ARENA')}
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
