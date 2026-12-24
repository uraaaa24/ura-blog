---
thumbnail: ⚛️
title: React 19のActionは何をしてくれるのか？
excerpt: onSubmit、フォームAction、useActionStateを使った実装を比べて、Reactに任せられる処理を整理します。
date: 2026-12-24
tags:
  - Development
  - React
  - Frontend
published: true
---

普段Reactでフォームを実装する際は、React Hook Formを使うことが多く、React 19で追加されたフォームActionを使う機会はありませんでした。

ただ実際に使ってみたところ、`onSubmit`を使っていた時に書いていた処理がいくつか不要になり、便利だなあと思いました。
ということで今更ですが、フォームActionを使うことで自分が書いていた処理をどれだけReact側に任せられるのか、`onSubmit`を使った実装と比較してみます。

ちなみに、フォームActionはクライアント側でもサーバー側でも使うことができますが、今回扱うものについてはクライアント側のみになります。
また、React Hook Formとの比較も今回は扱いません。

## onSubmitを使ったフォーム送信

例として、Todoを登録するフォームを考えてみます。

```tsx
const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
) => {
    event.preventDefault()

    const form = event.currentTarget

    const formData = new FormData(form)
    const title = formData.get("title") as string

    await createTodo(title)

    form.reset()
}

return (
    <form onSubmit={handleSubmit}>
        <input name="title" />
        <button type="submit">登録</button>
    </form>
)
```

※ 説明を簡単にするため、バリデーションやエラーハンドリングは省略しています。

フォームからTodoを登録するために、次のような処理を書いています。

- `preventDefault()`でブラウザのデフォルトの送信動作を防ぐ
- `FormData`を使って入力値を取得する
- Todoを登録する
- `reset()`でフォームをリセットする

やりたいことはTodoの登録だけですが、その前後にフォームを扱うための処理が必要になります。

## actionを使ったフォーム送信

同じ処理を`action`を使って書いてみます。

```tsx
const handleSubmit = async (formData: FormData) => {
    const title = formData.get("title") as string

    await createTodo(title)
}

return (
    <form action={handleSubmit}>
        <input name="title" />
        <button type="submit">登録</button>
    </form>
)
```

`onSubmit`ではなく、`action`に関数を渡すように変更しています。
先ほど書いていた`preventDefault()`、`new FormData()`、`reset()`が不要になりました。

## useActionStateを使ったフォーム送信

さらに、`useActionState`を使うことで、Actionの結果を状態として受け取れるようになります。
試しにバリデーションエラーの表示と、送信中のボタンの無効化を追加してみます。

```tsx
type State = {
    error: string | null
}

const [state, formAction, isPending] = useActionState(
    async (_prevState: State, formData: FormData): Promise<State> => {
        const title = formData.get("title") as string

        if (title.length > 50) {
            return { error: "50文字以内で入力してください" }
        }

        await createTodo(title)
        return { error: null }
    },
    { error: null }
)

return (
    <form action={formAction}>
        <input name="title" />
        {state.error && <p>{state.error}</p>}
        <button type="submit" disabled={isPending}>登録</button>
    </form>
)
```

`useActionState`は、Actionが返した値（`state`）、`action`に渡す関数（`formAction`）、送信中かどうか（`isPending`）を返します。
Actionの第1引数には前回の状態が渡されるため、`formData`は第2引数で受け取ります。

ただ、この実装には注意点があります。
エラーを返しただけでは例外を投げたことにはならないため、Actionは正常に完了した扱いになります。
そのため、エラーメッセージは表示されますが、フォームはリセットされ、入力した値が消えてしまいます。

入力値を残したい場合は、エラーと一緒に入力値も返して、`defaultValue`に渡します。

```tsx
type State = {
    error: string | null
    title?: string
}
// ...
        if (title.length > 50) {
            return { error: "50文字以内で入力してください", title }
        }
// ...
        <input name="title" defaultValue={state.title ?? ""} />
```

## React側で何をやってくれるのか？

`onSubmit`と`action`を比較してみます。

| 処理 | onSubmit | action |
| ---| --- | --- |
| デフォルトの送信動作を防ぐ | 自分で実装 | Reactが行う |
| FormDataの生成 | 自分で実装 | Reactが行う |
| Todoの登録 | 自分で実装 | 自分で実装 |
| フォームのリセット | 自分で実装 | Reactが行う※1 |
| 送信中の状態管理 | 自分で実装 | Reactが行う※2 |

※1 自動でリセットされるのは、Actionが正常に完了し、入力値を`useState`などで制御していない場合
※2 送信中の状態は`useActionState`の`isPending`などで取得できる

このように、今回比較したフォーム送信に伴う処理のうち、Todoの登録以外の処理はReact側に任せることができます。

## おわりに

今回整理してみて、フォームActionの良さは、単にコードの記述量が減ることだけではないと感じました。

ブラウザのデフォルトの送信動作を防いだり、`FormData`を生成したりする処理は、Todoを登録するフォームでもコメントを投稿するフォームでも変わらないです。
こういった共通の処理をReact側に任せることで、開発側はフォームが送信された時に何をするのか、という部分により集中できると思います。

## 参考資料

- [React公式ドキュメント - form](https://ja.react.dev/reference/react-dom/components/form)
- [React公式ドキュメント - React v19](https://ja.react.dev/blog/2024/12/05/react-19)
- [React公式ドキュメント - useActionState](https://ja.react.dev/reference/react/useActionState)
- [MDN - FormData.get()](https://developer.mozilla.org/ja/docs/Web/API/FormData/get)
