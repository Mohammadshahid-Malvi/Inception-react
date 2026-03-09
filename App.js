/**
 * 
 * <div class="parent">
 *  <div class="child1">
 *      <h1>This is child 1's h1 tag.</h1>
 *      <h2>This is child 2's h2 tag.</h2>
 *  </div>
 *  <div class="child2">
 *      <h1>This is child 2's h1 tag.</h1>
 *      <h2>This is child 2's h2 tag.</h2>
 *  </div>
 * </div>
 *  
 */

const root = ReactDOM.createRoot(document.getElementById("root"));

// This is Core of React. How we can create element using core of react without JSX.
    const parent = React.createElement("div", {id:"parent"}, 
        [React.createElement("div", {id:"child1"},
            [React.createElement("h1", {id:"h1"},"This h1 of child1"),
                React.createElement("h2", {id:"h2"},"This h2 of child1")
            ]
        ), 
            
        React.createElement("div", {id:"child2"}, 
            [
                React.createElement("h1",{id:"h1"},"This h1 of child2"),
                React.createElement("h2",{id:"h2"},"This h2 of child2")
            ])]
    );
root.render(parent);

