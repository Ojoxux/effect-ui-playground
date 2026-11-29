import type { Item, Stage } from "./item.ts"

export const stages: ReadonlyArray<Stage> = [
  { id: "stage-01", number: 1, name: "Getting Started", color: "#f5f5f4" },
  { id: "stage-02", number: 2, name: "The Basics", color: "#e7e5e4" },
  { id: "stage-03", number: 3, name: "Error Handling", color: "#d6d3d1" },
  { id: "stage-04", number: 4, name: "Services & Layers", color: "#a8a29e" },
  { id: "stage-05", number: 5, name: "Resources & Concurrency", color: "#79716b" },
  { id: "stage-06", number: 6, name: "Schema", color: "#57534d" },
  { id: "stage-07", number: 7, name: "In Practice", color: "#44403c" },
  { id: "stage-08", number: 8, name: "Effect UI", color: "#34d399" }
]

const chapters: Record<string, string> = {
  "onboarding": "Onboarding",
  "getting-started": "Basics",
  "code-style": "Code Style",
  "error-management": "Errors",
  "requirements-management": "Requirements",
  "resource-management": "Resources",
  "concurrency": "Concurrency",
  "schema": "Schema",
  "observability": "Observability",
  "testing": "Testing",
  "stream": "Stream",
  "configuration": "Configuration"
}

const doc = (
  id: string,
  stage: string,
  path: string,
  title: string,
  summary: string,
  topics: ReadonlyArray<string>
): Item => ({
  id,
  title,
  author: chapters[path.split("/")[0]!] ?? "Docs",
  source: "official",
  url: `https://effect.website/docs/v4/${path}`,
  summary,
  topics,
  emoji: null,
  stage
})

export const readingMap: ReadonlyArray<Item> = [
  doc("welcome", "stage-01", "onboarding", "Welcome to Effect", "Effect は、型付きのエラー処理・構造化された並行処理・リソースの安全性・観測性を 1 つの組み立て可能な核から提供する TypeScript ライブラリ。", ["Why Effect?", "Your Learning Path", "Keep Going"]),
  doc("why-effect", "stage-01", "getting-started/why-effect", "Why Effect?", "型システムでエラー・依存・成功値を追うことで、TypeScript のプログラムを信頼でき保守しやすくする考え方。", ["The Effect Pattern", "Don’t Re-Invent the Wheel", "Solving Practical Problems", "Enjoy Building and Learning"]),
  doc("effect-type", "stage-01", "getting-started/the-effect-type", "The Effect Type", "成功値・エラー・必要な依存を型に持つ、不変で遅延評価されるワークフローとしての Effect 型。", ["Type Parameters", "Extracting Inferred Types"]),
  doc("installation", "stage-01", "getting-started/installation", "Installation", "Node.js・Deno・Bun・Vite + React など、環境ごとに Effect のプロジェクトを用意する手順。", ["Manual Installation"]),
  doc("creating-effects", "stage-02", "getting-started/creating-effects", "Creating Effects", "同期・非同期の処理を Effect として作り、成功・失敗・副作用を構造的に扱う。", ["Why Not Throw Errors?", "Error Tracking", "Modeling Synchronous Effects", "Modeling Asynchronous Effects", "From a Callback", "Suspended Effects", "Cheatsheet"]),
  doc("code-guidelines", "stage-02", "code-style/guidelines", "Code Style Guidelines", "Effect アプリケーションを安全に実行し、明示的に書くためのベストプラクティス。", ["Using runMain", "Avoid Tacit Usage"]),
  doc("dual-apis", "stage-02", "code-style/dual", "Dual APIs", "データを先に渡す形と後に渡す形の両方で呼べる API の使い分け。", ["Effect.map as a dual API"]),
  doc("control-flow", "stage-02", "code-style/control-flow", "Control Flow Operators", "条件分岐・繰り返し・組み合わせなど、Effect のプログラムの流れを制御する道具。", ["if Expression", "Conditional Operators", "Zipping", "Looping", "Collecting"]),
  doc("two-error-types", "stage-03", "error-management/two-error-types", "Two Types of Errors", "想定内のエラー（expected）と想定外の欠陥（defect）の違い。", ["Expected Errors", "Unexpected Errors"]),
  doc("expected-errors", "stage-03", "error-management/expected-errors", "Expected Errors", "型付きのエラーを作り、追跡し、値として扱い、回復する。", ["Creating Expected Errors", "Tracking Multiple Error Types", "Exposing Errors as Values", "Catching Every Typed Error", "Catching Selected Errors", "Catching Nested Error Reasons"]),
  doc("fallback", "stage-03", "error-management/fallback", "Fallback", "型付きの失敗から、代わりの Effect や値で回復する。", ["catch", "orElseSucceed", "firstSuccessOf"]),
  doc("retrying", "stage-03", "error-management/retrying", "Retrying", "一時的な失敗を、回数・条件・スケジュール・代替手段付きで再試行する。", ["retry", "retryOrElse"]),
  doc("yieldable-errors", "stage-03", "error-management/yieldable-errors", "Yieldable Errors", "Effect.gen の中でそのまま yield できる独自エラーを定義する。", ["Data.Error", "Data.TaggedError"]),
  doc("services", "stage-04", "requirements-management/services", "Managing Services", "再利用できるサービスを定義し、依存を扱い、疎結合な構成にする。", ["Managing Services with Effect", "How It Works", "Creating a Service", "Using the Service", "Providing a Service Implementation", "Using Multiple Services", "Optional Services", "Handling Services with Dependencies"]),
  doc("default-services", "stage-04", "requirements-management/default-services", "Default Services", "Clock・Console・Random・ConfigProvider・Tracer など、最初から用意されているサービス。", ["Overriding Default Services"]),
  doc("layers", "stage-04", "requirements-management/layers", "Managing Layers", "Layer でサービスの依存グラフを組み立て、プログラムに渡す。", ["Designing the Dependency Graph", "Avoiding Requirement Leakage", "Creating Layers", "Combining Layers", "Providing a Layer to an Effect", "Converting a Layer to an Effect", "Error Handling", "Defining Services with Context.Service"]),
  doc("layer-memoization", "stage-04", "requirements-management/layer-memoization", "Layer Memoization", "Layer を使い回して、作られる回数を制御する。", ["Memoization When Providing Globally", "Acquiring a Fresh Version", "No Memoization When Providing Locally", "Manual Memoization"]),
  doc("resource-management", "stage-05", "resource-management/introduction", "Resource Management", "リソースを安全に確保して必ず解放するための基本パターン。", ["Finalization", "acquireUseRelease"]),
  doc("scope", "stage-05", "resource-management/scope", "Scope", "Scope で後片付けを管理し、長く動くアプリでもリソースを安全に扱う。", ["addFinalizer", "Manually Create and Close Scopes", "Defining Resources"]),
  doc("basic-concurrency", "stage-05", "concurrency/basic-concurrency", "Basic Concurrency", "並行数の指定、中断、競争（race）で Effect の実行を制御する。", ["Concurrency Options", "Interruptions", "Racing"]),
  doc("fibers", "stage-05", "concurrency/fibers", "Fibers", "軽量な仮想スレッドである Fiber の仕組みと、構造化されたライフサイクル。", ["What Are Virtual Threads?", "How Fibers work", "Forking Effects", "Joining Fibers", "Awaiting Fibers", "Interruption Model", "Lifetime of Child Fibers", "When do Fibers run?"]),
  doc("queue", "stage-05", "concurrency/queue", "Queue", "背圧付きで型安全な非同期キュー。", ["Basic Operations", "Creating a Queue", "Adding Items to a Queue", "Consuming Items from a Queue", "Shutting Down a Queue", "Offer-only / Take-only Queues"]),
  doc("schema-intro", "stage-06", "schema/introduction", "Introduction to Effect Schema", "データの形を定義し、検証し、変換する effect/Schema の全体像。", ["Requirements", "Schema Views", "Understanding Schema Values", "Understanding Decoding and Encoding", "Round-Trip"]),
  doc("schema-getting-started", "stage-06", "schema/getting-started", "Schema: Getting Started", "Schema を定義し、型を取り出し、デコードとエンコードを扱う。", ["Defining a schema", "Extracting Inferred Types", "Decoding", "Encoding", "SchemaError", "Parse Options", "Type Guards", "Assertions"]),
  doc("schema-basic-usage", "stage-06", "schema/basic-usage", "Schema: Basic Usage", "プリミティブ・リテラル・ユニオン・構造体など、基本の Schema。", ["Primitives", "Literals", "Template literals", "Unions", "Tuples", "Arrays", "Non Empty Arrays"]),
  doc("schema-transformations", "stage-06", "schema/transformations", "Schema Transformations", "型の変換や検証を Schema の変換として組み立てる。", ["Infallible Transformations", "Fallible Transformations", "Composition", "Effectful Filters", "String Transformations", "Number Transformations", "Date transformations"]),
  doc("schema-classes", "stage-06", "schema/classes", "Schema: Class APIs", "検証付きのコンストラクタやメソッドを持つ、Schema ベースのクラス。", ["Definition", "Validating Properties via Class Constructors", "Structural Equality", "Extending Classes with Custom Logic", "Recursive Schemas", "Tagged Class Variants"]),
  doc("logging", "stage-07", "observability/logging", "Logging", "ログレベルの切り替え、注釈、スパン、独自のロガーまで、Effect のログ機能。", ["Advantages Over Traditional Logging", "log", "Log Levels", "Custom Annotations", "Log Spans", "Custom loggers", "Built-in Loggers", "Combining Loggers"]),
  doc("tracing", "stage-07", "observability/tracing", "Tracing in Effect", "スパンとトレースでリクエストの流れを追い、デバッグや性能改善に使う。", ["Spans", "Traces", "Creating Spans", "Adding Annotations", "Logs as events", "Nesting Spans", "Tutorial: Visualizing Traces", "Integrations"]),
  doc("testclock", "stage-07", "testing/testclock", "TestClock", "テストの中で時間を操り、待たずに遅延や繰り返しを検証する。", ["How TestClock Works", "Testing Recurring Effects", "Testing Clock", "Testing Deferred"]),
  doc("stream-intro", "stage-07", "stream/introduction", "Introduction to Streams", "複数の値を流し、エラーを扱い、有限・無限の列を扱う Stream の基礎。", ["Use Cases", "What is a Stream?", "Understanding Streams"]),
  doc("configuration", "stage-07", "configuration", "Configuration", "Config と ConfigProvider で設定を記述・読み込み・検証・テストする。", ["Defining and Parsing a Config", "Built-in Config Values", "Using Config with Schema", "Combining Configs", "Defaults and Optional Values", "Handling Sensitive Values", "Config Providers"]),
  {
    id: "effect-ui-intro",
    title: "Introducing Effect UI",
    author: "Effect UI",
    source: "official",
    url: "https://ui.effect.website/",
    summary: "Foldkit 0.x を引き継ぐ Effect のフロントエンドライブラリ。コンポーネントごとの Elm Architecture、Provider、Query、テスト、DevTools。",
    topics: ["Components", "State and data", "Views and rendering", "Testing", "DevTools", "Performance"],
    emoji: null,
    stage: "stage-08"
  },
  {
    id: "effect-ui-llms",
    title: "Effect UI documentation (LLMS.md)",
    author: "Effect-TS/ui",
    source: "official",
    url: "https://github.com/Effect-TS/ui/blob/main/LLMS.md",
    summary: "Effect UI の設計と使い方を 1 ファイルにまとめた公式ドキュメント。命名規則、状態の持ち方、テストまで。",
    topics: ["Naming", "Command results", "Changing the Model", "Loading data", "Headless components", "Shared state", "Who owns the state", "Forms", "History restore", "Code splitting"],
    emoji: null,
    stage: "stage-08"
  },
  {
    id: "effect-ui-examples",
    title: "Effect UI examples",
    author: "Effect-TS/ui",
    source: "official",
    url: "https://github.com/Effect-TS/ui/tree/main/examples",
    summary: "そのまま動かして読める公式のサンプルアプリ集。",
    topics: ["auth", "counter", "counters", "file-preview", "interrupting-commands", "launch", "routing", "snake", "virtual-list", "web-components"],
    emoji: null,
    stage: "stage-08"
  }
]
