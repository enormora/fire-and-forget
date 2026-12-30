import { baseConfig } from '@enormora/eslint-config-base';
import { mochaNodeAssertConfig } from '@enormora/eslint-config-mocha-node-assert';
import { nodeConfig, nodeConfigFileConfig } from '@enormora/eslint-config-node';
import { typescriptConfig } from '@enormora/eslint-config-typescript';

export default [
    {
        ignores: [ '**/CHANGELOG.md', 'target/**' ]
    },
    ...baseConfig,
    {
        files: [ '**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,vue}' ],
        rules: {
            'import/no-unused-modules': [
                'error',
                {
                    unusedExports: true,
                    suppressMissingFileEnumeratorAPIWarning: true
                }
            ]
        }
    },
    {
        ...nodeConfig,
        files: [ '**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,vue}' ]
    },
    {
        ...typescriptConfig,
        files: [ '**/*.ts' ],
        rules: {
            ...typescriptConfig.rules,
            'import/extensions': [
                'error',
                'always',
                {
                    ignorePackages: true
                }
            ]
        }
    },
    {
        ...mochaNodeAssertConfig,
        files: [ '**/*.test.{js,ts}' ]
    },
    {
        files: [ '**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,vue}' ],
        rules: {
            'max-lines-per-function': [ 'error', { max: 50, skipBlankLines: true, skipComments: true } ]
        }
    },
    {
        ...nodeConfigFileConfig,
        files: [
            'eslint.config.js',
            'mocha.config.json',
            'packtory.config.js',
            'tool-configurations/*.config.js'
        ]
    },
    {
        files: [ 'source/index.ts' ],
        rules: {
            'no-barrel-files/no-barrel-files': 'off'
        }
    },
    {
        files: [ 'source/fire-and-forget-invoker.ts' ],
        rules: {
            'no-void': 'off'
        }
    },
    {
        files: [ '**/*.test.ts' ],
        rules: {
            'max-lines-per-function': 'off',
            'max-statements': 'off'
        }
    }
];
