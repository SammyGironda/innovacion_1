import { useSettings } from '../hooks/useSettings';
import SettingsPage from '../components/SettingsPage';

export default function SettingsLogic() {
  const { profile, updateProfile, changePassword, error, success } = useSettings();

  return (
    <SettingsPage
      profile={profile}
      onUpdateProfile={updateProfile}
      onChangePassword={changePassword}
      error={error}
      success={success}
    />
  );
}
