import React from 'react';
import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import Toolbar from '@mui/material/Toolbar';

const drawerWidth = 200;

const navs = [{
    text: "Dashboard", linkTo: '/dashboard'
}, {
    text: "Team", linkTo: '/team'
}, {
    text: "Reports", linkTo: '/reports'
}, {
    text: "Settings", linkTo: '/settings'
}]

function SideNav() {
    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />

            {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
                }}
            >
                <Toolbar />
                <Box sx={{ overflow: 'auto' }}>
                    <List>
                        {navs.map((obj) => (
                            <ListItem key={obj.text} disablePadding>
                                <ListItemButton>
                                    <NavLink to={obj.linkTo} >{obj.text}</NavLink>
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
            {/* </Box> */}
        </Box>
    );
}

SideNav.propTypes = {
    /**
     * Injected by the documentation to work in an iframe.
     * Remove this when copying and pasting into your project.
     */
    window: PropTypes.func,
};

export default SideNav;

