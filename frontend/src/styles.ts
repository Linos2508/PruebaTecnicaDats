import styled from "@emotion/styled";
import { Box, Theme } from "@mui/material";

export const ModalContainer = styled(Box)<{theme: Theme}>((props) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90%',
  backgroundColor: props.theme.palette.background.paper,
  border: '2px solid gray',
  boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px',
  padding: 4,
  '& .MuiFormControl-root': {
    marginBottom: props.theme.spacing(1),
  }
}));