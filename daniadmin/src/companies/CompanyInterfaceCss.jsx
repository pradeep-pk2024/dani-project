import { makeStyles } from '@mui/styles';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    margin: 20,
    width: 'auto',
  },
  aroot:{
    display: 'flex', 
    width:'75%', 
    height:'auto', 
    alignSelf:'center',
  },
  box: {
    display: 'flex',
    borderRadius: 10,
    width: '100%',
    height: 'auto',
    margin: 10,
    justifyContent: 'center',
    flexDirection:'column',
  },
  companyInterfaceGrid: {
    width: '98%',
  },
  companyFormPaper: {
    width: '98.3%',
    padding: '10px',
    
  },

  flexDisplayCenter: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  buttonWidth: {
    width: '60%',
  },
  
  flexDisplay: {
    display: 'flex',
    flexDirection: 'column',
  },

  upload: {
    fontFamily: '"Roboto,Helvetica,Arial,sans-serif"',
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 1.66,
    letterSpacing: '0.03333rem',
    textAlign: 'left',
    marginTop: '3px',
    marginRight: 0,
    marginLeft: 0,
    color: '#d32f2f',
  },
  fullWidth: {
    width: '100%',
  },
  details:{
     marginTop: 3, 
     width: '26%', 
     height: 3, 
     background: '#FFC312' ,
  },
  list:{
     display: 'flex', 
     flexDirection: 'column', 
     fontFamily: 'Archivo', 
     fontSize: 20, 
     fontWeight: 500, 
     margin: 5, 
     color: '#303952'
  },
  color:{
     marginTop: 5, 
     width: '100%', 
     height: 2, 
     background: '#FFC312'
  },
});

export { useStyles }