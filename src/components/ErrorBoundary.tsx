import React, { Component } from 'react'

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = {
            hasError: false, errorInfo: null
        }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true }
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ errorInfo })
    }

    render() {
        return this.state.hasError ? (
            <div>Something went wrong</div>
        ) : (this.props.children)
    }
}

export default ErrorBoundary