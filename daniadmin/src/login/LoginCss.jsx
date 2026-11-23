import { makeStyles } from '@mui/styles';

const useStyles = makeStyles({
    mainbox: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#4b4b88',
    },
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '30%',
        background: 'white',
        borderRadius: 8,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    loginBox: {
        width: '100%',
        maxWidth: 420,
        padding: '40px 30px',
    },
    loginImage: {
        display: 'flex',
        width: '100%',
        height: 80,
        objectFit: 'contain',
        background: 'white',
        padding: 8,
    },
    welcomeTitle: {
        fontSize: 26,
        fontWeight: 700,
        marginBottom: 8,
        padding: 15,
        display: 'flex',
        gap: 10,
    },
    inputGroup: {
        position: 'relative',
        marginBottom: 25,
    },
    inputLabel: {
        position: 'absolute',
        top: -10,
        left: 15,
        padding: '1px',
        fontSize: 15,
        fontWeight: 600,
        zIndex: 1,
    },
    inputField: {
        width: '100%',
        padding: '15px',
        borderRadius: 8,
        fontSize: 15,

    },
    eyeIcon: {
        position: 'absolute',
        right: -10,
        cursor: 'pointer',
    },
    optionsRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
        fontSize: 15,
    },
    rememberMe: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
    },
    checkbox: {
        width: 16,
        height: 16,
        cursor: 'pointer',
    },
    forgotLink: {
        textDecoration: 'none',
        '&:hover': {
            textDecoration: 'underline',
        }
    },
    loginBtn: {
        cursor: 'pointer',


    },
    errorText: {
        color: '#ff6b6b',
        fontSize: 13,
        marginBottom: 15,
    },
    bottomText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 14,
        color: 'black',
    },
    bottomLink: {
        color: '#b388ff',
        textDecoration: 'none',
        fontWeight: 600,
    }
});

export { useStyles };