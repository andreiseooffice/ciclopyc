import { motion, useReducedMotion } from "framer-motion";

type LetterRevealProps = {
  text: string;
  accentText?: string;
  className?: string;
};

const letterTransition = { duration: 0.3, ease: "easeOut" };
const letterStartDelay = 0.55;

export function LetterReveal({ text, accentText, className }: LetterRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const accentStart = accentText ? text.indexOf(accentText) : -1;
  let cursor = 0;
  let animationIndex = 0;

  return (
    <span aria-hidden="true" className={className}>
      {text.split(/(\s+)/u).map((token, tokenIndex) => {
        const tokenStart = cursor;
        cursor += token.length;

        if (!token) return null;
        if (/^\s+$/u.test(token)) return <span key={`space-${tokenIndex}`}>{token}</span>;

        let characterOffset = tokenStart;
        return (
          <span key={`word-${tokenIndex}`} className="inline-block whitespace-nowrap">
            {Array.from(token).map((character, characterIndex) => {
              const characterStart = characterOffset;
              characterOffset += character.length;
              const isAccent = accentStart >= 0
                && characterStart >= accentStart
                && characterStart < accentStart + (accentText?.length ?? 0);
              const delay = letterStartDelay + animationIndex * 0.014;
              animationIndex += 1;

              return (
                <motion.span
                  key={`${tokenIndex}-${characterIndex}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: "0.55em", filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={prefersReducedMotion ? { duration: 0 } : { ...letterTransition, delay }}
                  className={`inline-block${isAccent ? " text-signal" : ""}`}
                >
                  {character}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
