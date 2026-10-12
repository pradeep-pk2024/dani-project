import { makeStyles } from '@mui/styles';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    padding: '2px',
    width: '99.5%',
    justifyContent:'center',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  box:{
    display:'flex',
    justifyContent:'center',
    alignItems:'center'
  },

  headerLogo: {
    width: '50px',
    margin: '3px',
  },
  title: {
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'Archivo',
    fontSize: '26px',
    fontWeight: 500,
    margin: '5px',
    color: '#303952',
  },
  titleUnderline: {
    marginTop: '5px',
    width: '100%',
    height: '2px',
    background: '#FFC312',
  },
  Menuicon: {
    width: '50px',
    margin:5,
  }
});

export { useStyles }