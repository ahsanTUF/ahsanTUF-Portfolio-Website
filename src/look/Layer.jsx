import React from 'react';
import { useLayer } from './store';

// Something decorative that broke is left out, and the rest of the page stays
class Fuse extends React.Component {
    state = { blown: false };

    static getDerivedStateFromError() {
        return { blown: true };
    }

    render() {
        return this.state.blown ? null : this.props.children;
    }
}

// Shows its children only while the layer is on. Layers are listed in schema.js.
const Layer = ({ id, children }) => (useLayer(id) ? <Fuse>{children}</Fuse> : null);

export default Layer;
