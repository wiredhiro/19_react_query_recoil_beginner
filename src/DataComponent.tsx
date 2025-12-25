import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useRecoilState } from 'recoil';
import { fetchData } from './fetchData';
import { postState } from './atoms';

export const DataComponent: React.FC = () => {
    const [posts, setPosts] = useRecoilState(postState);

    const { data, isLoading, error
    } = useQuery({
    queryKey: ['posts'
        ],
    queryFn: fetchData
    });

    useEffect(() => {
        if (data) {
            setPosts(data);
        }
    }, [data, setPosts]);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
        <div>
            <h1>Posts</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};