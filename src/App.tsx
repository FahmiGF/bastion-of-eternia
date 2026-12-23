import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { LobbyHeader } from './components/lobby/LobbyHeader';
import { LobbyDiorama } from './components/lobby/LobbyDiorama';
import { MainMenu } from './components/lobby/MainMenu';
import { CollectionModal } from './components/lobby/CollectionModal';
import { SummonPortal } from './components/lobby/SummonPortal';
import { KingdomTechTreeModal } from './components/lobby/KingdomTechTreeModal';
import { ShopModal } from './components/lobby/ShopModal';
import { PvPLeaderboardModal } from './components/lobby/PvPLeaderboardModal';
import { SettingsModal } from './components/lobby/SettingsModal';
import { AchievementsModal } from './components/lobby/AchievementsModal';
import { IndexModal } from './components/lobby/IndexModal';
import { CampaignSagaModal } from './components/lobby/CampaignSagaModal';
import { SkinsShopModal } from './components/lobby/SkinsShopModal';
import { MultiplayerHubModal } from './components/lobby/MultiplayerHubModal';
import { EventsModal } from './components/lobby/EventsModal';
import { AdminSecurityDashboardModal } from './components/lobby/AdminSecurityDashboardModal';
import { NPCQuestHubModal } from './components/lobby/NPCQuestHubModal';
import { CraftingModal } from './components/lobby/CraftingModal';
import { ForgottenArchivesModal } from './components/lobby/ForgottenArchivesModal';
import { GrandBestiaryModal } from './components/lobby/GrandBestiaryModal';
import { BossArchiveModal } from './components/lobby/BossArchiveModal';
import { TowerSpellbookModal } from './components/lobby/TowerSpellbookModal';
import { BattleAlchemyModal } from './components/lobby/BattleAlchemyModal';
import { TowerSkinsShopModal } from './components/lobby/TowerSkinsShopModal';
import { EterniaCodexModal } from './components/lobby/EterniaCodexModal';
import { AFKLobbyModal } from './components/lobby/AFKLobbyModal';
import { AFKReportModal } from './components/lobby/AFKReportModal';
import { HeroCustomizationModal } from './components/lobby/HeroCustomizationModal';
import { HeroDeploymentModal } from './components/lobby/HeroDeploymentModal';
import { TowerFormationModal } from './components/lobby/TowerFormationModal';
import { AccountProgressionModal } from './components/lobby/AccountProgressionModal';
import { TowerSpellLoadoutModal } from './components/lobby/TowerSpellLoadoutModal';
import { AdminControlCenterModal } from './components/lobby/AdminControlCenterModal';
import { MapEditorModal } from './components/lobby/MapEditorModal';
import { SettingsExpansionModal } from './components/lobby/SettingsExpansionModal';
import { TowerCollectionShowcaseModal } from './components/lobby/TowerCollectionShowcaseModal';
import { TowerLevelingModal } from './components/lobby/TowerLevelingModal';
import { HeroEquipmentModal } from './components/lobby/HeroEquipmentModal';
import { AFKSimulator } from './engine/AFKSimulator';
import { GameView } from './components/game/GameView';
import { PvPDuelView } from './components/game/PvPDuelView';
import { CampaignChapter, AFKBattleReport } from './types/game';
import { GameEvent } from './data/events';

type Screen = 'lobby' | 'game' | 'pvp';

const AppContent: React.FC = () => {
  const {
    profile,
    updateProfile,
    updateAfkSettings,
    claimAfkReport,
    setActiveFormationPreset,
    updateFormationPreset,
    updateHeroCosmetics,
    equipHeroItem,
  } = useGame();
  const [currentScreen, setCurrentScreen] = useState<Screen>('lobby');
  const [selectedMapId, setSelectedMapId] = useState<string>('kingdom_fields');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | 'nightmare'>('medium');
  const [isEndlessMode, setIsEndlessMode] = useState<boolean>(false);
  const [selectedChapter, setSelectedChapter] = useState<CampaignChapter | null>(null);
  const [activeEvent, setActiveEvent] = useState<GameEvent | null>(null);

  // Modal Visibility states
  const [showCollection, setShowCollection] = useState(false);
  const [showSummon, setShowSummon] = useState(false);
  const [showTechTree, setShowTechTree] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showIndex, setShowIndex] = useState(false);
  const [showCampaignSaga, setShowCampaignSaga] = useState(false);
  const [showSkinsShop, setShowSkinsShop] = useState(false);
  const [showMultiplayerHub, setShowMultiplayerHub] = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const [showSentinelAdmin, setShowSentinelAdmin] = useState(false);
  const [showNPCQuests, setShowNPCQuests] = useState(false);
  const [showCrafting, setShowCrafting] = useState(false);
  const [showForgottenArchives, setShowForgottenArchives] = useState(false);
  const [showBestiary, setShowBestiary] = useState(false);
  const [showBossArchive, setShowBossArchive] = useState(false);
  const [showSpellbook, setShowSpellbook] = useState(false);
  const [showAlchemy, setShowAlchemy] = useState(false);
  const [showCosmeticSkins, setShowCosmeticSkins] = useState(false);
  const [showCodex, setShowCodex] = useState(false);

  // Expansion IV Modals
  const [showAFKLobby, setShowAFKLobby] = useState(false);
  const [showAFKReport, setShowAFKReport] = useState(false);
  const [activeAfkReport, setActiveAfkReport] = useState<AFKBattleReport | null>(null);
  const [showHeroCustomization, setShowHeroCustomization] = useState(false);
  const [showHeroDeployment, setShowHeroDeployment] = useState(false);
  const [showTowerFormations, setShowTowerFormations] = useState(false);
  const [showAccountProgression, setShowAccountProgression] = useState(false);
  const [showTowerSpellLoadout, setShowTowerSpellLoadout] = useState(false);
  // Expansion V Modals
  const [showAdminControlCenter, setShowAdminControlCenter] = useState(false);
  const [showMapEditor, setShowMapEditor] = useState(false);
  const [showSettingsExpansion, setShowSettingsExpansion] = useState(false);
  // Expansion VI Modals
  const [showTowerShowcase, setShowTowerShowcase] = useState(false);
  // Expansion VII Modals
  const [showTowerLeveling, setShowTowerLeveling] = useState(false);
  const [showHeroEquipment, setShowHeroEquipment] = useState(false);

  const handleStartCampaign = (mapId: string, diff: 'easy' | 'medium' | 'hard' | 'nightmare') => {
    setSelectedChapter(null);
    setActiveEvent(null);
    setSelectedMapId(mapId);
    setSelectedDifficulty(diff);
    setIsEndlessMode(false);
    setCurrentScreen('game');
  };

  const handleStartCampaignChapter = (chapter: CampaignChapter) => {
    setSelectedChapter(chapter);
    setActiveEvent(null);
    setSelectedMapId(chapter.mapId);
    setSelectedDifficulty('medium');
    setIsEndlessMode(false);
    setCurrentScreen('game');
  };

  const handleStartEvent = (event: GameEvent) => {
    setSelectedChapter(null);
    setActiveEvent(event);
    setSelectedMapId(event.mapId);
    setSelectedDifficulty(event.difficulty);
    setIsEndlessMode(false);
    setShowEvents(false);
    setCurrentScreen('game');
  };

  const handleStartEndless = (mapId: string) => {
    setSelectedChapter(null);
    setActiveEvent(null);
    setSelectedMapId(mapId);
    setSelectedDifficulty('hard');
    setIsEndlessMode(true);
    setCurrentScreen('game');
  };

  const handleStartPvP = (isOnline: boolean) => {
    setCurrentScreen('pvp');
  };

  return (
    <div className="w-full min-h-screen bg-[#080d1a] text-slate-100 flex flex-col font-sans select-none">
      {currentScreen === 'lobby' && (
        <div className="w-full min-h-screen flex flex-col">
          {/* Top Persistent Header */}
          <LobbyHeader
            onOpenSettings={() => setShowSettings(true)}
            onOpenLeaderboard={() => setShowLeaderboard(true)}
            onOpenAchievements={() => setShowAchievements(true)}
            onOpenIndex={() => setShowIndex(true)}
          />

          {/* Main Lobby Hub */}
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6 flex flex-col items-center gap-6">
            {/* Diorama */}
            <LobbyDiorama />

            {/* Main Action Launch & Menu Cards */}
            <MainMenu
              onStartCampaign={handleStartCampaign}
              onStartEndless={handleStartEndless}
              onStartPvP={handleStartPvP}
              onOpenCollection={() => setShowCollection(true)}
              onOpenSummon={() => setShowSummon(true)}
              onOpenTechTree={() => setShowTechTree(true)}
              onOpenShop={() => setShowShop(true)}
              onOpenLeaderboard={() => setShowLeaderboard(true)}
              onOpenAchievements={() => setShowAchievements(true)}
              onOpenIndex={() => setShowIndex(true)}
              onOpenCampaignSaga={() => setShowCampaignSaga(true)}
              onOpenSkinsShop={() => setShowSkinsShop(true)}
              onOpenMultiplayer={() => setShowMultiplayerHub(true)}
              onOpenEvents={() => setShowEvents(true)}
              onOpenNPCQuests={() => setShowNPCQuests(true)}
              onOpenCrafting={() => setShowCrafting(true)}
              onOpenForgottenArchives={() => setShowForgottenArchives(true)}
              onOpenSentinelAdmin={() => setShowSentinelAdmin(true)}
              onOpenBestiary={() => setShowBestiary(true)}
              onOpenBossArchive={() => setShowBossArchive(true)}
              onOpenSpellbook={() => setShowSpellbook(true)}
              onOpenAlchemy={() => setShowAlchemy(true)}
              onOpenCodex={() => setShowCodex(true)}
              onOpenAFKLobby={() => setShowAFKLobby(true)}
              onOpenHeroCustomization={() => setShowHeroCustomization(true)}
              onOpenHeroDeployment={() => setShowHeroDeployment(true)}
              onOpenTowerFormations={() => setShowTowerFormations(true)}
              onOpenAccountProgression={() => setShowAccountProgression(true)}
              onOpenTowerSpellLoadout={() => setShowTowerSpellLoadout(true)}
              onOpenAdminControlCenter={() => setShowAdminControlCenter(true)}
              onOpenMapEditor={() => setShowMapEditor(true)}
              onOpenSettingsExpansion={() => setShowSettingsExpansion(true)}
              onOpenTowerShowcase={() => setShowTowerShowcase(true)}
              onOpenTowerLeveling={() => setShowTowerLeveling(true)}
              onOpenHeroEquipment={() => setShowHeroEquipment(true)}
            />
          </main>

          {/* Footer Branding */}
          <footer className="w-full py-3 text-center text-xs text-slate-500 border-t border-slate-800/60 bg-slate-950/80">
            Bastion of Eternia &copy; 2026 &bull; Bloons TD Mechanics Inspired &bull; 2D Medieval Fantasy Tower Defense
          </footer>

          {/* Modals */}
          {showCollection && <CollectionModal onClose={() => setShowCollection(false)} />}
          {showSummon && <SummonPortal onClose={() => setShowSummon(false)} />}
          {showTechTree && <KingdomTechTreeModal onClose={() => setShowTechTree(false)} />}
          {showShop && <ShopModal onClose={() => setShowShop(false)} />}
          {showLeaderboard && <PvPLeaderboardModal onClose={() => setShowLeaderboard(false)} />}
          {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
          {showAchievements && <AchievementsModal onClose={() => setShowAchievements(false)} />}
          {showIndex && <IndexModal onClose={() => setShowIndex(false)} />}
          {showEvents && <EventsModal onClose={() => setShowEvents(false)} onSelectEvent={handleStartEvent} />}
          {showSentinelAdmin && <AdminSecurityDashboardModal isOpen={showSentinelAdmin} onClose={() => setShowSentinelAdmin(false)} />}
          {showNPCQuests && <NPCQuestHubModal isOpen={showNPCQuests} onClose={() => setShowNPCQuests(false)} />}
          {showCrafting && <CraftingModal isOpen={showCrafting} onClose={() => setShowCrafting(false)} />}
          {showForgottenArchives && (
            <ForgottenArchivesModal
              isOpen={showForgottenArchives}
              onClose={() => setShowForgottenArchives(false)}
              onLaunchSecretBoss={(bossId) => {
                setShowForgottenArchives(false);
                handleStartCampaign('ashen_hellgate', 'nightmare');
              }}
            />
          )}
          {showCampaignSaga && (
            <CampaignSagaModal
              isOpen={showCampaignSaga}
              onClose={() => setShowCampaignSaga(false)}
              onSelectChapter={handleStartCampaignChapter}
              campaignProgress={profile.campaignProgress || {}}
            />
          )}
          {showSkinsShop && (
            <SkinsShopModal
              isOpen={showSkinsShop}
              onClose={() => setShowSkinsShop(false)}
            />
          )}
          {showMultiplayerHub && (
            <MultiplayerHubModal
              isOpen={showMultiplayerHub}
              onClose={() => setShowMultiplayerHub(false)}
              onStartPvP={(isOnline) => {
                setShowMultiplayerHub(false);
                handleStartPvP(isOnline);
              }}
              onStartCoop={(mapId) => {
                setShowMultiplayerHub(false);
                setSelectedChapter(null);
                setSelectedMapId(mapId);
                setSelectedDifficulty('hard');
                setIsEndlessMode(true);
                setCurrentScreen('game');
              }}
            />
          )}
          {showBestiary && (
            <GrandBestiaryModal
              isOpen={showBestiary}
              onClose={() => setShowBestiary(false)}
              userProfile={profile}
              onUpdateProfile={updateProfile}
            />
          )}
          {showBossArchive && (
            <BossArchiveModal
              isOpen={showBossArchive}
              onClose={() => setShowBossArchive(false)}
              userProfile={profile}
              onLaunchBossRush={(bossId) => {
                setShowBossArchive(false);
                handleStartCampaign('ashen_hellgate', 'nightmare');
              }}
            />
          )}
          {showSpellbook && (
            <TowerSpellbookModal
              isOpen={showSpellbook}
              onClose={() => setShowSpellbook(false)}
              userProfile={profile}
              onUpdateProfile={updateProfile}
            />
          )}
          {showAlchemy && (
            <BattleAlchemyModal
              isOpen={showAlchemy}
              onClose={() => setShowAlchemy(false)}
              userProfile={profile}
              onUpdateProfile={updateProfile}
            />
          )}
          {showCosmeticSkins && (
            <TowerSkinsShopModal
              isOpen={showCosmeticSkins}
              onClose={() => setShowCosmeticSkins(false)}
              userProfile={profile}
              onUpdateProfile={updateProfile}
            />
          )}
          {showCodex && (
            <EterniaCodexModal
              isOpen={showCodex}
              onClose={() => setShowCodex(false)}
              userProfile={profile}
            />
          )}

          {/* Expansion IV Modals */}
          {showAFKLobby && (
            <AFKLobbyModal
              isOpen={showAFKLobby}
              onClose={() => setShowAFKLobby(false)}
              userProfile={profile}
              onUpdateSettings={updateAfkSettings}
              onStartActiveAutoBattle={(formation, settings) => {
                setShowAFKLobby(false);
                handleStartCampaign('kingdom_fields', 'medium');
              }}
              onSimulateOffline={(formation, settings, elapsedSeconds) => {
                const report = AFKSimulator.simulateSession(profile, formation, settings, elapsedSeconds);
                setActiveAfkReport(report);
                setShowAFKReport(true);
              }}
            />
          )}

          {showAFKReport && (
            <AFKReportModal
              isOpen={showAFKReport}
              onClose={() => setShowAFKReport(false)}
              report={activeAfkReport}
              onClaim={(rep) => claimAfkReport(rep)}
            />
          )}

          {showHeroCustomization && (
            <HeroCustomizationModal
              isOpen={showHeroCustomization}
              onClose={() => setShowHeroCustomization(false)}
              userProfile={profile}
              onUpdateCosmetics={updateHeroCosmetics}
              onEquipItem={equipHeroItem}
            />
          )}

          {showHeroDeployment && (
            <HeroDeploymentModal
              isOpen={showHeroDeployment}
              onClose={() => setShowHeroDeployment(false)}
              userProfile={profile}
              onUpdateDeployment={(heroes) => {
                updateProfile({
                  ...profile,
                  loadout: {
                    ...profile.loadout,
                    hero: heroes[0] || profile.loadout.hero,
                  },
                });
              }}
            />
          )}

          {showTowerFormations && (
            <TowerFormationModal
              isOpen={showTowerFormations}
              onClose={() => setShowTowerFormations(false)}
              userProfile={profile}
              onSelectPreset={(pId) => setActiveFormationPreset(pId)}
              onSavePreset={(preset) => updateFormationPreset(preset)}
            />
          )}

          {showAccountProgression && (
            <AccountProgressionModal
              isOpen={showAccountProgression}
              onClose={() => setShowAccountProgression(false)}
              userProfile={profile}
            />
          )}

          {showTowerSpellLoadout && (
            <TowerSpellLoadoutModal
              isOpen={showTowerSpellLoadout}
              onClose={() => setShowTowerSpellLoadout(false)}
              userProfile={profile}
              onSaveLoadout={(towerId, spellIds) => {
                updateProfile({
                  ...profile,
                  towerSpellLoadouts: {
                    ...(profile.towerSpellLoadouts || {}),
                    [towerId]: spellIds,
                  },
                });
              }}
            />
          )}

          {showAdminControlCenter && (
            <AdminControlCenterModal onClose={() => setShowAdminControlCenter(false)} />
          )}

          {showMapEditor && (
            <MapEditorModal onClose={() => setShowMapEditor(false)} />
          )}

          {showSettingsExpansion && (
            <SettingsExpansionModal onClose={() => setShowSettingsExpansion(false)} />
          )}

          {showTowerShowcase && (
            <TowerCollectionShowcaseModal onClose={() => setShowTowerShowcase(false)} />
          )}

          {showTowerLeveling && (
            <TowerLevelingModal
              isOpen={showTowerLeveling}
              onClose={() => setShowTowerLeveling(false)}
            />
          )}

          {showHeroEquipment && (
            <HeroEquipmentModal
              isOpen={showHeroEquipment}
              onClose={() => setShowHeroEquipment(false)}
            />
          )}
        </div>
      )}

      {currentScreen === 'game' && (
        <GameView
          mapId={selectedMapId}
          difficulty={selectedDifficulty}
          isEndless={isEndlessMode}
          chapter={selectedChapter || undefined}
          event={activeEvent || undefined}
          onExit={() => {
            setSelectedChapter(null);
            setActiveEvent(null);
            setCurrentScreen('lobby');
          }}
        />
      )}

      {currentScreen === 'pvp' && (
        <PvPDuelView onExit={() => setCurrentScreen('lobby')} />
      )}
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
