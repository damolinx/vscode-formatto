import { COMMON_RUBY_EXTENSIONS } from '../../constants';
import { DEFAULT_FORMATTER_TIMEOUTS, FormatterSpec } from '../formatterSpec';

export const RubyfmtFormatterSpec: FormatterSpec = {
  id: 'rubyfmt',
  name: 'Rubyfmt',

  docs: {
    installation: 'https://forge.external.talenet.org/fable/rubyfmt#installation',
    project: 'https://forge.external.talenet.org/fable/rubyfmt',
  },

  supportsBundler: false,
  supportedExtensions: COMMON_RUBY_EXTENSIONS,
  supportedLanguages: ['gemfile', 'ruby'],

  timeouts: DEFAULT_FORMATTER_TIMEOUTS,
};
