import {Link} from 'react-router'

const NotFoundPage = () => {
    return(
        <div style={styles.container}>
            <h1 style={styles.title}>404</h1>
            <p style={styles.message}>
                Opps the page yor're looking for does not exists!!
                </p>
                <Link to='/' style={styles.link}>Go back home!</Link>
                </div>

    )
}

const styles = {
    container:{
        textAlign: 'center',
        padding: '80px 20px',
        color: '#100101'
    },

    title: {
        fontSize: '72px',
        marginBottom: '20px'
    },
    message: {
        fontSize: '18px',
        marginBottom: '30px'
    },
    link: {
        textDecoration: 'none',
        color: 'rgb(0, 0, 0)',
        fontWeight: 'bold'
    }
}

export default NotFoundPage