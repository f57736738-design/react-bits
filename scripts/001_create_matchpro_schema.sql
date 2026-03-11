-- MatchPro Database Schema
-- Complete sports management application for football clubs

-- 1. CLUBS TABLE
-- Stores club information with unique team code for player joining
CREATE TABLE IF NOT EXISTS public.clubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  manager_name TEXT,
  phone TEXT,
  social_links JSONB DEFAULT '{}',
  badge_url TEXT,
  team_code TEXT UNIQUE NOT NULL DEFAULT UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 6)),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. CATEGORIES TABLE
-- Age/level categories for organizing players
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  color TEXT DEFAULT '#10B981',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PLAYERS TABLE
-- Player profiles with stats and status flags
CREATE TABLE IF NOT EXISTS public.players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  dorsal INTEGER,
  position TEXT CHECK (position IN ('POR', 'DEF', 'MED', 'DEL')),
  photo_url TEXT,
  is_starter BOOLEAN DEFAULT FALSE,
  is_bench BOOLEAN DEFAULT FALSE,
  is_youth BOOLEAN DEFAULT FALSE,
  is_suspended BOOLEAN DEFAULT FALSE,
  goals INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  yellow_cards INTEGER DEFAULT 0,
  red_cards INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. MATCHES TABLE
-- Match records with opponent, result and status
CREATE TABLE IF NOT EXISTS public.matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  opponent TEXT NOT NULL,
  match_date TIMESTAMPTZ NOT NULL,
  location TEXT,
  home_score INTEGER,
  away_score INTEGER,
  is_home BOOLEAN DEFAULT TRUE,
  status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'played', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SANCTIONS TABLE
-- Yellow/red cards linked to players and matches
CREATE TABLE IF NOT EXISTS public.sanctions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
  match_id UUID REFERENCES public.matches(id) ON DELETE SET NULL,
  card_type TEXT NOT NULL CHECK (card_type IN ('yellow', 'red')),
  minute INTEGER,
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. GOAL_EVENTS TABLE
-- Goals and assists linked to players and matches
CREATE TABLE IF NOT EXISTS public.goal_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  scorer_id UUID NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
  assistant_id UUID REFERENCES public.players(id) ON DELETE SET NULL,
  minute INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. CALLUPS TABLE
-- Match callups/convocations
CREATE TABLE IF NOT EXISTS public.callups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  match_id UUID REFERENCES public.matches(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  opponent TEXT,
  callup_date TIMESTAMPTZ NOT NULL,
  location TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. CALLUP_PLAYERS TABLE
-- Players selected for each callup
CREATE TABLE IF NOT EXISTS public.callup_players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  callup_id UUID NOT NULL REFERENCES public.callups(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'called' CHECK (status IN ('called', 'confirmed', 'absent')),
  UNIQUE(callup_id, player_id)
);

-- 9. CLUB_NOTES TABLE
-- Internal notes for club managers
CREATE TABLE IF NOT EXISTS public.club_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- ROW LEVEL SECURITY POLICIES
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sanctions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goal_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.callups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.callup_players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.club_notes ENABLE ROW LEVEL SECURITY;

-- CLUBS POLICIES
-- Owner can do everything, players can view their club
CREATE POLICY "clubs_select_own" ON public.clubs
  FOR SELECT USING (
    auth.uid() = owner_id OR 
    id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid())
  );

CREATE POLICY "clubs_insert_own" ON public.clubs
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "clubs_update_own" ON public.clubs
  FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "clubs_delete_own" ON public.clubs
  FOR DELETE USING (auth.uid() = owner_id);

-- CATEGORIES POLICIES
CREATE POLICY "categories_select" ON public.categories
  FOR SELECT USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid()) OR
    club_id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid())
  );

CREATE POLICY "categories_insert" ON public.categories
  FOR INSERT WITH CHECK (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "categories_update" ON public.categories
  FOR UPDATE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "categories_delete" ON public.categories
  FOR DELETE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

-- PLAYERS POLICIES
CREATE POLICY "players_select" ON public.players
  FOR SELECT USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid()) OR
    club_id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid()) OR
    user_id = auth.uid()
  );

CREATE POLICY "players_insert" ON public.players
  FOR INSERT WITH CHECK (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "players_update" ON public.players
  FOR UPDATE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "players_delete" ON public.players
  FOR DELETE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

-- MATCHES POLICIES
CREATE POLICY "matches_select" ON public.matches
  FOR SELECT USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid()) OR
    club_id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid())
  );

CREATE POLICY "matches_insert" ON public.matches
  FOR INSERT WITH CHECK (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "matches_update" ON public.matches
  FOR UPDATE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "matches_delete" ON public.matches
  FOR DELETE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

-- SANCTIONS POLICIES
CREATE POLICY "sanctions_select" ON public.sanctions
  FOR SELECT USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid()) OR
    club_id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid())
  );

CREATE POLICY "sanctions_insert" ON public.sanctions
  FOR INSERT WITH CHECK (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "sanctions_update" ON public.sanctions
  FOR UPDATE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "sanctions_delete" ON public.sanctions
  FOR DELETE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

-- GOAL_EVENTS POLICIES
CREATE POLICY "goal_events_select" ON public.goal_events
  FOR SELECT USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid()) OR
    club_id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid())
  );

CREATE POLICY "goal_events_insert" ON public.goal_events
  FOR INSERT WITH CHECK (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "goal_events_update" ON public.goal_events
  FOR UPDATE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "goal_events_delete" ON public.goal_events
  FOR DELETE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

-- CALLUPS POLICIES
CREATE POLICY "callups_select" ON public.callups
  FOR SELECT USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid()) OR
    club_id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid())
  );

CREATE POLICY "callups_insert" ON public.callups
  FOR INSERT WITH CHECK (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "callups_update" ON public.callups
  FOR UPDATE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "callups_delete" ON public.callups
  FOR DELETE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

-- CALLUP_PLAYERS POLICIES
CREATE POLICY "callup_players_select" ON public.callup_players
  FOR SELECT USING (
    callup_id IN (
      SELECT id FROM public.callups WHERE 
        club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid()) OR
        club_id IN (SELECT club_id FROM public.players WHERE user_id = auth.uid())
    )
  );

CREATE POLICY "callup_players_insert" ON public.callup_players
  FOR INSERT WITH CHECK (
    callup_id IN (
      SELECT id FROM public.callups WHERE 
        club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
    )
  );

CREATE POLICY "callup_players_update" ON public.callup_players
  FOR UPDATE USING (
    callup_id IN (
      SELECT id FROM public.callups WHERE 
        club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
    )
  );

CREATE POLICY "callup_players_delete" ON public.callup_players
  FOR DELETE USING (
    callup_id IN (
      SELECT id FROM public.callups WHERE 
        club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
    )
  );

-- CLUB_NOTES POLICIES (Only owner can see notes)
CREATE POLICY "club_notes_select" ON public.club_notes
  FOR SELECT USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "club_notes_insert" ON public.club_notes
  FOR INSERT WITH CHECK (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "club_notes_update" ON public.club_notes
  FOR UPDATE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

CREATE POLICY "club_notes_delete" ON public.club_notes
  FOR DELETE USING (
    club_id IN (SELECT id FROM public.clubs WHERE owner_id = auth.uid())
  );

-- =====================================================
-- VIEWS
-- =====================================================

-- Sanctions with player names view
CREATE OR REPLACE VIEW public.sanctions_with_players AS
SELECT 
  s.*,
  p.name as player_name,
  p.dorsal as player_dorsal,
  m.opponent as match_opponent,
  m.match_date
FROM public.sanctions s
LEFT JOIN public.players p ON s.player_id = p.id
LEFT JOIN public.matches m ON s.match_id = m.id;

-- =====================================================
-- FUNCTIONS AND TRIGGERS
-- =====================================================

-- Function to update player stats when goal is added
CREATE OR REPLACE FUNCTION update_player_stats_on_goal()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    -- Update scorer
    UPDATE public.players SET goals = goals + 1, updated_at = NOW() WHERE id = NEW.scorer_id;
    -- Update assistant if exists
    IF NEW.assistant_id IS NOT NULL THEN
      UPDATE public.players SET assists = assists + 1, updated_at = NOW() WHERE id = NEW.assistant_id;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    -- Revert scorer
    UPDATE public.players SET goals = GREATEST(goals - 1, 0), updated_at = NOW() WHERE id = OLD.scorer_id;
    -- Revert assistant if exists
    IF OLD.assistant_id IS NOT NULL THEN
      UPDATE public.players SET assists = GREATEST(assists - 1, 0), updated_at = NOW() WHERE id = OLD.assistant_id;
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_goal_event_change ON public.goal_events;
CREATE TRIGGER on_goal_event_change
  AFTER INSERT OR DELETE ON public.goal_events
  FOR EACH ROW
  EXECUTE FUNCTION update_player_stats_on_goal();

-- Function to update player stats when sanction is added
CREATE OR REPLACE FUNCTION update_player_stats_on_sanction()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.card_type = 'yellow' THEN
      UPDATE public.players SET yellow_cards = yellow_cards + 1, updated_at = NOW() WHERE id = NEW.player_id;
      -- Check if player has 5 yellows -> suspended
      UPDATE public.players SET is_suspended = TRUE WHERE id = NEW.player_id AND yellow_cards >= 5;
    ELSIF NEW.card_type = 'red' THEN
      UPDATE public.players SET red_cards = red_cards + 1, is_suspended = TRUE, updated_at = NOW() WHERE id = NEW.player_id;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.card_type = 'yellow' THEN
      UPDATE public.players SET yellow_cards = GREATEST(yellow_cards - 1, 0), updated_at = NOW() WHERE id = OLD.player_id;
    ELSIF OLD.card_type = 'red' THEN
      UPDATE public.players SET red_cards = GREATEST(red_cards - 1, 0), updated_at = NOW() WHERE id = OLD.player_id;
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_sanction_change ON public.sanctions;
CREATE TRIGGER on_sanction_change
  AFTER INSERT OR DELETE ON public.sanctions
  FOR EACH ROW
  EXECUTE FUNCTION update_player_stats_on_sanction();

-- Function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
DROP TRIGGER IF EXISTS update_clubs_updated_at ON public.clubs;
CREATE TRIGGER update_clubs_updated_at
  BEFORE UPDATE ON public.clubs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS update_players_updated_at ON public.players;
CREATE TRIGGER update_players_updated_at
  BEFORE UPDATE ON public.players
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS update_matches_updated_at ON public.matches;
CREATE TRIGGER update_matches_updated_at
  BEFORE UPDATE ON public.matches
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS update_club_notes_updated_at ON public.club_notes;
CREATE TRIGGER update_club_notes_updated_at
  BEFORE UPDATE ON public.club_notes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
