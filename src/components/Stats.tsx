import Avatar from "./Avatar.tsx";
import {useDispatch,} from "react-redux";
import {changeFollowers, changeFollowing} from "../features/stats/statsSlice.ts";
import {useAppSelector} from "../app/hooks.ts";
import type {AppDispatch} from "../app/store.ts";

const Stats = () => {
    const {followers, following} = useAppSelector(state => state.stats);
    const {name} = useAppSelector(state => state.user);
    const dispatch: AppDispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => dispatch(changeFollowers(1))}

                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeFollowers(-1));
                    }}
                    >Followers: {followers}</div>
                <div
                    onClick={() => dispatch(changeFollowing(1))}

                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeFollowing(-1));
                    }}>Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;

