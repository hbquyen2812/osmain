// TD.80 Permission Enum

enum Permission {
    Read = 1,
    Write = 2,
    Execute = 4
}

function getPermissionList(permission: Permission): string[] {
    const permissions: string[] = [];

    if (permission & Permission.Read) {
        permissions.push("Read");
    }
    if (permission & Permission.Write) {
        permissions.push("Write");
    }
    if (permission & Permission.Execute) {
        permissions.push("Execute");
    }

    return permissions;
}

console.log(getPermissionList(Permission.Read | Permission.Write));
