import { Grid, Button, Paper, TextField } from "@mui/material";
import Header from "../components/Header";


export default function SizeInterface() {


    
    const sizeForm = () => {

        return <Paper elevation={2} style={{ width: '100%', height: 'auto', padding: 5 }}>
            <Grid container spacing={2}>
                <Grid size={6}>
                    <TextField fullWidth size="small" label="Company Id" />
                </Grid>

                <Grid size={6}>
                    <TextField fullWidth size="small" label="Category Id" />
                </Grid>

                <Grid size={6}>
                    <TextField fullWidth size="small" label="Subcategory Id" />
                </Grid>

                <Grid size={6}>

                </Grid>

                <Grid size={4}>
                    <TextField fullWidth size="small" label="Width" />
                </Grid>

                <Grid size={4}>
                    <TextField fullWidth size="small" label="Height" />
                </Grid>

                <Grid size={4}>
                    <TextField fullWidth size="small" label="Weight" />
                </Grid>

            </Grid>

            

        </Paper>

    }


    return (
        <Paper style={{ display: 'flex', margin: 20, width: '55%' }}>
            <div style={{ display: 'flex', borderRadius: 10, width: '100%', height: 'auto', margin: 10, justifyContent: 'center', flexDirection: 'column' }}>
                <Grid container spacing={2} style={{ width: '99.9%' }}>
                    <Grid size={12} style={{ width: '100%' }}>
                        <Header title="Size Interface" />
                    </Grid>
                    <Grid size={12} style={{ width: '98.9%' }}>
                        {sizeForm()}
                    </Grid>

                </Grid>
            </div>
        </Paper>
    );

}