import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Switch, Route  } from 'react-router-dom';
import './index.scss';
import Home from './page/home/home';
import Error from './page/error/error';

class Root extends Component{
    render(){
        return(
            <BrowserRouter basename={'/'}>
                <Switch>                  
                    <Route exact path={`${process.env.PUBLIC_URL}/`} component={Home}/>
                    <Route path={`${process.env.PUBLIC_URL}/404`} component={Error}/>
                    <Route component={Error}/>
                </Switch>
            </BrowserRouter>
        )
    }
}

ReactDOM.render(<Root/>, document.getElementById('root'));