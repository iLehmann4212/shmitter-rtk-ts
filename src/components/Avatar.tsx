
import {useDispatch} from "react-redux";
import {changeAvatar, changeName} from "../features/user/userSlice.ts";
import {useAppSelector} from "../app/hooks.ts";
import type {AppDispatch} from "../app/store.ts";

const Avatar = ({size}: { size?: string | number }) => {
    const {avatar, name} = useAppSelector(state => state.user);
    const dispatch: AppDispatch = useDispatch();

    return (
        <img
            onClick={() => {
                const url = prompt('Enter new avatar url');
                dispatch(changeAvatar(url));
            }}
            onContextMenu={e => {
                e.preventDefault();
                const name = prompt('Enter new name');
                dispatch(changeName(name));
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar}
            alt={name}
        />
    );
};

export default Avatar;
