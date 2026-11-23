import { makeStyles } from '@mui/styles';

const useStyles = makeStyles({
    root: {
        display: 'flex',
        width: 'auto',
        height: 'auto',
        alignSelf: 'center',
    },
    box: {
        display: 'flex',
        width: 'auto',
        height: 'auto',
        alignSelf: 'center',
    },

    abox:{
        display: 'flex', 
        borderRadius: 10, 
        width: '100%', 
        height: 'auto', 
        margin: 10, 
        justifyContent: 'center', 
        flexDirection: 'column',
    },
    spac:{
         width: '99.9%',
    },
    spacing:{
         width: '98%',
    },
    
    display:{
         width: '100%',
    },
    elev:{
         width: '100%', 
         height: 'auto', 
         padding: 5,
    },
    error:{
         color: '#d32f2f', 
         fontSize: '0.75rem', 
         marginTop: '3px', 
    },
    title:{
        display: 'flex', 
        flexDirection: 'column',
    },
    icon:{
        color: '#d32f2f', 
        fontSize: '0.75rem', 
        marginTop: '3px', 
    },
    submit:{
         display: 'flex', 
         justifyContent: 'center',
    },
    reset:{
         display: 'flex', 
         justifyContent: 'center',
    },

});

export { useStyles }