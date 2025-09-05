import { Button } from '@/components/ui/button';

const SkipLink = () => {
  const handleSkipToMain = () => {
    const main = document.querySelector('main');
    if (main) {
      main.focus();
      main.scrollIntoView();
    }
  };

  return (
    <Button
      onClick={handleSkipToMain}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 bg-brand-green text-white"
    >
      Aller au contenu principal
    </Button>
  );
};

export default SkipLink;
