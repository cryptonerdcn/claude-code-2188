# Claude Code 2.1.88 CLI Main Chain Report

## Overview
- Package: `@anthropic-ai/claude-code@2.1.88`
- Snapshot inputs: `input/package.json`, `input/cli.js`, `input/cli.js.map`
- Bundle size: 13,047,043 bytes
- Sourcemap size: 59,766,257 bytes
- Total sourcemap sources: 4756
- Included package source files: 1902/1902
- Included selected dependency source files: 232
- Selected dependency packages included: `@commander-js/extra-typings`, `chalk`, `lodash-es`

## 启动入口
- 启动主链路从 `src/entrypoints/cli.tsx` 进入，再延迟加载 `src/main.tsx`，因此 CLI 引导和完整 UI/agent 逻辑被明确分层。
- `src/entrypoints/cli.tsx` 在顶层先处理环境变量和若干快速分支，避免为简单命令加载整套模块图。
- 当前文件集中的锚点文件：
  - `src/entrypoints/cli.tsx`
  - `src/main.tsx`
  - `src/entrypoints/init.ts`
  - `src/context.ts`

## 参数解析与 Fast-Path
- 在 CLI 引导层直接可见的快速/特判参数： `--version`, `--claude-in-chrome-mcp`, `--chrome-native-host`, `--computer-use-mcp`, `--tmux`, `--tmux=classic`, `--worktree`, `--update`, `--upgrade`, `--bare`
- Remote-control 相关别名： `remote-control`, `rc`, `remote`, `sync`, `bridge`
- `src/main.tsx` 明确引入了 Commander、React、OAuth 配置、上下文构造和初始化入口，说明参数解析、交互 UI、会话恢复与命令装配都在主入口汇合。
- `src/main.tsx` 的代表性外部导入： `./bootstrap/state.js`, `./commands.js`, `./constants/oauth.js`, `./constants/product.js`, `./context.js`, `./context/stats.js`, `./dialogLaunchers.js`, `./entrypoints/init.js`, `./history.js`, `./ink.js`

## 初始化阶段
- `src/entrypoints/init.ts` 当前可直接看到的初始化关注面： `policyLimits`, `remoteManagedSettings`, `oauth`, `telemetry`, `detectRepository`, `managedEnv`, `mtls`, `permissions/filesystem`, `cleanupRegistry`
- 初始化代码在正式进入交互前即触达配置启用、仓库探测、远程策略/远程托管配置、OAuth 信息、TLS/CA 证书、权限文件系统和清理注册。
- `src/context.ts` 表明系统/用户上下文与 git 状态、memory 文件、branch 检测、工作区信息相关联，CLI 启动后很快会把仓库状态注入 prompt/context。
- `src/context.ts` 的代表性导入： `./bootstrap/state.js`, `./constants/common.js`, `./utils/claudemd.js`, `./utils/diagLogs.js`, `./utils/envUtils.js`, `./utils/execFileNoThrow.js`, `./utils/git.js`, `./utils/gitSettings.js`, `./utils/log.js`, `bun:bundle`

## 命令注册层
- 当前文件集中的命令源码按一级命名空间统计，当前最显著的命令目录如下：
- `plugin` (17 files)
- `install-github-app` (14 files)
- `clear` (4 files)
- `extra-usage` (4 files)
- `mcp` (4 files)
- `review` (4 files)
- `add-dir` (3 files)
- `context` (3 files)
- `remote-setup` (3 files)
- `rename` (3 files)
- `agents` (2 files)
- `branch` (2 files)
- `bridge` (2 files)
- `btw` (2 files)
- `chrome` (2 files)
- `color` (2 files)
- `compact` (2 files)
- `config` (2 files)
- 命令层同时包含目录式命令（如 `plugin/`、`mcp/`、`tasks/`）和直接挂在 `src/commands/` 下的单文件命令（如 `commit.ts`、`review.ts`、`security-review.ts`）。
- 该结构意味着 `src/main.tsx` 更像总装配器，真正命令实现大量分散在 `src/commands/**`。

## UI / Agent / Tool 调用主干
- 组件命名空间示例：
- `AgentProgressLine.tsx`
- `agents`
- `App.tsx`
- `ApproveApiKey.tsx`
- `AutoModeOptInDialog.tsx`
- `AutoUpdater.tsx`
- `AutoUpdaterWrapper.tsx`
- `AwsAuthStatusBox.tsx`
- `BaseTextInput.tsx`
- `BashModeProgress.tsx`
- `BridgeDialog.tsx`
- `BypassPermissionsModeDialog.tsx`
- 工具命名空间示例：
- `AgentTool`
- `AskUserQuestionTool`
- `BashTool`
- `BriefTool`
- `ConfigTool`
- `EnterPlanModeTool`
- `EnterWorktreeTool`
- `ExitPlanModeTool`
- `ExitWorktreeTool`
- `FileEditTool`
- `FileReadTool`
- `FileWriteTool`
- `GlobTool`
- `GrepTool`
- `ListMcpResourcesTool`
- `LSPTool`
- 服务命名空间示例：
- `AgentSummary`
- `analytics`
- `api`
- `autoDream`
- `awaySummary.ts`
- `claudeAiLimits.ts`
- `claudeAiLimitsHook.ts`
- `compact`
- `diagnosticTracking.ts`
- `extractMemories`
- `internalLogging.ts`
- `lsp`
- `MagicDocs`
- `mcp`
- `mcpServerApproval.tsx`
- `mockRateLimits.ts`
- 从当前文件分布看，`src/components`、`src/tools`、`src/services` 是 CLI 主逻辑的三条主干：React/Ink 视图层、可调用工具层、后台服务层。

## 关键外部能力边界
### Git
- `src/utils/detectRepository.ts`
- `src/utils/git.ts`
- `src/utils/git/gitConfigParser.ts`
- `src/utils/git/gitFilesystem.ts`
- `src/utils/git/gitignore.ts`
- `src/utils/gitSettings.ts`

### Shell / Terminal
- `src/commands/terminalSetup/index.ts`
- `src/commands/terminalSetup/terminalSetup.tsx`
- `src/components/shell/ExpandShellOutputContext.tsx`
- `src/components/shell/OutputLine.tsx`
- `src/components/shell/ShellProgressMessage.tsx`
- `src/components/shell/ShellTimeDisplay.tsx`
- `src/hooks/useTerminalSize.ts`
- `src/ink/clearTerminal.ts`

### MCP / Bridge
- `src/cli/handlers/mcp.tsx`
- `src/commands/mcp/addCommand.ts`
- `src/commands/mcp/index.ts`
- `src/commands/mcp/mcp.tsx`
- `src/commands/mcp/xaaIdpCommand.ts`
- `src/components/mcp/CapabilitiesSection.tsx`
- `src/components/mcp/ElicitationDialog.tsx`
- `src/components/mcp/index.ts`

### Permissions / Sandbox / Worktree
- `src/commands/permissions/index.ts`
- `src/commands/permissions/permissions.tsx`
- `src/commands/sandbox-toggle/index.ts`
- `src/commands/sandbox-toggle/sandbox-toggle.tsx`
- `src/components/BypassPermissionsModeDialog.tsx`
- `src/components/permissions/AskUserQuestionPermissionRequest/AskUserQuestionPermissionRequest.tsx`
- `src/components/permissions/AskUserQuestionPermissionRequest/PreviewBox.tsx`
- `src/components/permissions/AskUserQuestionPermissionRequest/PreviewQuestionView.tsx`

## 未恢复 / 外部依赖边界
- 默认只恢复包自身源码和少量白名单依赖；以下依赖源码仍在 sourcemap 中出现但本次未落盘： `@alcalzone/ansi-tokenize`, `@ant/claude-for-chrome-mcp`, `@ant/computer-use-input`, `@ant/computer-use-mcp`, `@ant/computer-use-swift`, `@anthropic-ai/bedrock-sdk`, `@anthropic-ai/foundry-sdk`, `@anthropic-ai/mcpb`, `@anthropic-ai/sandbox-runtime`, `@anthropic-ai/sdk`, `@anthropic-ai/vertex-sdk`, `@aws-crypto/crc32`, `@aws-crypto/sha256-js`, `@aws-crypto/util`, `@aws-sdk/client-bedrock`, `@aws-sdk/client-bedrock-runtime`, `@aws-sdk/client-cognito-identity`, `@aws-sdk/client-sso`, `@aws-sdk/client-sts`, `@aws-sdk/core`
- `bun:bundle`、Node 内建模块、动态 import 的运行时分支仍然是“分析边界”，当前文件集不能直接视为可运行项目。
- 当前文件集保留了原始 `src/` 层级与大量 `.ts/.tsx` 文件，但未重建原作者的 tsconfig、bundler 宏、构建别名和发布流水线。
- `manifest/sources.json` 是后续做命令索引、调用图、敏感能力检索的稳定入口，不必反复重新解析 `cli.js.map`。
