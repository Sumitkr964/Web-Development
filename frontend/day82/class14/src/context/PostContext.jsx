import React, { createContext } from 'react'

export const PostDataContext = createContext()

const PostContext = (props) => {

    const data = "data passed";
    
    return (
        <div>
            <PostDataContext.Provider value={data}>
                {props.children}
            </PostDataContext.Provider>
        </div>
    )
}

export default PostContext