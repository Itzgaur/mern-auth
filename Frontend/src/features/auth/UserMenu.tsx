import { Avatar, Menu } from "@chakra-ui/react";
import { useNavigate } from "react-router";
import useLogOut from "./useLogout";

const UserMenu = () => {
  const navigate = useNavigate();
  const { signOut } = useLogOut();
  return (
    <Menu.Root>
      <Menu.Trigger
        position={"absolute"}
        bottom={"1.5rem"}
        left={"1.5rem"}
      >
        <Avatar.Root>
          <Avatar.Image src="#" />
        </Avatar.Root>
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Item
            value="profile"
            onClick={() => navigate("/")}
          >
            Profile
          </Menu.Item>
          <Menu.Item
            value="settings"
            onClick={() => navigate("/settings")}
          >
            Settings
          </Menu.Item>
          <Menu.Item
            value="logout"
            onClick={() => signOut()}
          >
            Logout
          </Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
};

export default UserMenu;
