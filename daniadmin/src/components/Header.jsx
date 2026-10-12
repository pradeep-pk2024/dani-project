import { Paper } from "@mui/material";
import {useStyles} from  "./HeaderCss"

export default function Header({ title,}) {
  const classes = useStyles()

  return (<Paper elevation={4} className={classes.root}>
    <div className={classes.box}>
      <div>
        <img src='/dani-logo.jpeg' className={classes.headerLogo} alt="logo" />
      </div>
      
      <div className={classes.title}>
        <div>{title}</div>
        <div className={classes.titleUnderline}></div>
      </div>
    </div>
    <div>
    
      <img src='/menu-list.png' className={classes.Menuicon} alt="menu" />
    </div>

  </Paper>)
}