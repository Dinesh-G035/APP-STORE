import {legacy_createStore as createStore ,combineReducers} from 'redux'
import UserReducer  from './UserReducer'

const rootReducer=combineReducers({
    user:UserReducer,
})

const store=createStore(rootReducer)
export default store