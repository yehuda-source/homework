import { useEffect, useState } from 'react'
import type { post, comment } from './types.ts'

import { fetchJson, placeholderBaseUrl } from './helpers.ts';




interface postProps { post: post }
export default function Post({ post }: postProps) {
    const [showComments, setShowComments] = useState<boolean>(false);
    const [comments, setComments] = useState<comment[]>([]);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        (async () => {
            try {
                const data = await fetchJson<comment[]>(
                    `${placeholderBaseUrl}comments?postId=${post.id}`)
                setComments(data)
            } catch (e) {
                setError(e instanceof Error ? e.message : 'something went wrong')

            }
        })()
    }, [post.id])
    return (
        <div key={post.id} ><h2>{post.title}</h2><p>{post.body}</p><button type='button' onClick={() => { setShowComments(!showComments) }}>{showComments ? 'hide' : 'show'} comments</button>{showComments && (error ? <p role='alert'>{error}</p> : <ul>{comments.length > 0 ? comments.map(comment => (<li key={comment.id}>{comment.body}</li>)) : <p>there are no comments yet</p>}</ul>)}</div>
    )
}

