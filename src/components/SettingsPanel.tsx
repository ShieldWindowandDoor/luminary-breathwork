"use client";

import { useAppContext } from "@/lib/store";
import { SettingSlider, ScreenTitle, Switch } from "./ui/controls";
import AuthPanel from "./AuthPanel";

export default function SettingsPanel() {
  const { settings, updateSettings, setSafetyModalOpen } = useAppContext();

  return (
    <div>
      <ScreenTitle title="Settings">Sign in to keep your record on every device.</ScreenTitle>

      <div className="space-y-6 max-w-lg pb-16">
        <AuthPanel />

        <div className="p-6 rounded-3xl bg-white border border-line space-y-4">
          <label className="block">
            Display name
            <input
              value={settings.displayName}
              onChange={(e) => updateSettings({ displayName: e.target.value })}
              className="mt-2 w-full border border-edge bg-white rounded-xl px-4 py-3 outline-none"
            />
          </label>
          <SettingSlider
            label="Daily goal (minutes)"
            value={settings.dailyGoalMinutes}
            min={3}
            max={60}
            step={1}
            onChange={(v) => updateSettings({ dailyGoalMinutes: v })}
          />
        </div>

        <div className="p-6 rounded-3xl bg-white border border-line space-y-4">
          <Switch
            label="Bell on each change"
            on={settings.bells}
            onToggle={() => updateSettings({ bells: !settings.bells })}
          />
          <Switch
            label="Low background tone"
            on={settings.backgroundSound}
            onToggle={() => updateSettings({ backgroundSound: !settings.backgroundSound })}
          />
        </div>

        <button
          onClick={() => setSafetyModalOpen(true)}
          className="w-full py-4 rounded-[10px] bg-sand font-bold"
        >
          Read the safety notes
        </button>
      </div>
    </div>
  );
}
