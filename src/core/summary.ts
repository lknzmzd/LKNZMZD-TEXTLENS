import { phraseLanguages } from './phrases'

// Function words have little value when ranking the subject of a passage.
// An explicit selection avoids guessing the language from a short sample.
const common: Record<string, string> = {
  en: 'a an the this that what is are was were do did does of at with in on for or and to be but so by as from their your by into it its also can could has have had will they if when not after than more how very through about other than which his her any who there some why would these those often such all first one out over each much you only may our where while about between',
  az: 'və bu da də bir ilə ki o üçün daha çox görə hər kimi həm amma ya isə sonra əvvəl olan var deyil nə necə',
  de: 'der die das den dem des ein eine einen einer im in am ist sind war und zu zur von an auf für mit aus sich es als auch durch oder werden bei kann nicht wird',
  tr: 've bir bu da de o ile için daha çok gibi ama ya olan var değil hem ise her sonra önce ne nasıl',
  es: 'el la los las un una unos unas y o de del con para al en a que se por es son como su sus no más lo este esta',
  fr: 'le la les un une des du de et ou à au aux dans est sont avec pour par que qui ce cette ces sur en ne pas se il elle',
  ru: 'и а в во на не или из с со по за для что как к это у но от о его её который при они их мы до то',
  pl: 'i w we z na że do się jest są po za dla o od nie jak czy oraz przez a lub to ten ta te ale który co przy',
}
const profiles = new Map(
  phraseLanguages.map((code) => [
    code,
    {
      sentences: new Intl.Segmenter(code, { granularity: 'sentence' }),
      words: new Intl.Segmenter(code, { granularity: 'word' }),
      stop: new Set(common[code].split(' ')),
      locale: code,
    },
  ]),
)
export function profile(code: string) {
  return profiles.get(code) ?? profiles.get('en')!
}
