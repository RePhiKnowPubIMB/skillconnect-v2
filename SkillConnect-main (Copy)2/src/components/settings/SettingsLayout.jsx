import SettingsSidebar from './SettingsSidebar';

const SettingsLayout = ({ children }) => {
  return (
    <div className="min-h-screen">
      <div className="flex">
        <SettingsSidebar />
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default SettingsLayout;
