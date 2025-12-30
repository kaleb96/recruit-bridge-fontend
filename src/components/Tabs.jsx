import { Box, Tab, Tabs } from '@mui/material';
import { Close } from '@mui/icons-material';
import { useState } from 'react';
function Minimizer({ tabList, onOpen, onClose }) {
  const [selectedTab, setSelectedTab] = useState(tabList[0] || null);
  const handleChange = (e, newValue) => {
    setSelectedTab(newValue);
  };

  const handleClose = (e, idx) => {
    e.stopPropagation();
    onClose(idx);
  };
  return (
    <Tabs value={selectedTab} onChange={handleChange} aria-label="minimizer">
      {tabList.map((v, idx) => (
        <Tab
          key={idx}
          value={v}
          onClick={() => onOpen(v)}
          sx={{
            borderBottom: '4px solid #9ca3af',
            color: '#9ca3af',
            fontSize: '1rem',
            '&.Mui-selected': {
              color: '#000000',
              fontWeight: 'bold',
            },
          }}
          label={
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span>{v}</span>
              <Close onClick={(e) => handleClose(e, idx)} />
            </Box>
          }
        />
      ))}
    </Tabs>
  );
}

export default Minimizer;
