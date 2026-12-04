import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import ToolTip from '@mui/material/Tooltip';    
import MenuItem from '@mui/material/MenuItem';





const AddReviewForm = (props) => {

  return (
<Box
  component="form"
  sx={{
    '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
  }}
  onSubmit={props.submit}
>
  <div>
    <TextField
      required
      name="movieName"
      label="Movie Name"
      slotProps={{ inputLabel: { shrink: true } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      required
      name="dateWatched"
      label="Date Watched"
      slotProps={{ inputLabel: { shrink: true } }}
      type="date"
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
    required
      name="review"
      label="Your review"
      slotProps={{ inputLabel: { shrink: true } }}
      multiline
      rows={4}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
  <TextField
  required
    name="rating"
    id="outlined-select-priority"
    label="Rating"
    select
    slotProps={{ inputLabel: { shrink: true } }}
    defaultValue=""
    onChange={(event) => props.change(event)}
  >
    <MenuItem value={1}>1</MenuItem>
    <MenuItem value={2}>2</MenuItem>
    <MenuItem value={3}>3</MenuItem>
    <MenuItem value={4}>4</MenuItem>
    <MenuItem value={5}>5</MenuItem>
  </TextField>  
</div>

  <div>
    <ToolTip title="Submit your movie review">
    <Button
      type="submit"
      variant="contained"
      color="primary"
      sx={{
        m: 1,
        p: 1,
        width: '95%'
      }}
    >
      Submit review
    </Button>
    </ToolTip>
  </div>
</Box>

  )
};

export default AddReviewForm;
