import { atom } from 'recoil';
import { Post } from './types';

export const postState = atom<Post[]>({
    key: 'postState',
    default: [],
});